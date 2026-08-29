import { m } from "framer-motion";
import { Clock, Sparkles, MessageSquare, Zap, Globe } from "lucide-react";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
}

export default function HowItWorksSection({ isUS }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  return (
    <section id="how-it-works" className="py-24 cv-auto dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="text-center mb-16"
        >
          <m.span variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Clock className="w-4 h-4" />
            Go Live in Under 10 Minutes
          </m.span>
          <m.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
            From Idea to{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              Production
            </span>
          </m.h2>
          <m.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {isUS
              ? " No IT team. No setup calls. No waiting. Four steps and your AI receptionist is live on your actual business phone line, whether you are a two-person shop or a company fielding thousands of calls a month."
              : "Four simple steps to deploy your AI voice agent. No coding required."}
          </m.p>
        </m.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-red-700 to-red-800 -translate-x-1/2 hidden md:block" />

          {/* Step 1: Build */}
          <m.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col md:flex-row items-center gap-8 mb-16"
          >
            <div className="flex-1 md:text-right order-2 md:order-1">
              <div className="bg-background rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center gap-3 mb-4 md:justify-end">
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 text-xs font-bold rounded-full">5 MIN</span>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">1. Build Your Agent</h3>
                <p className="text-muted-foreground mb-4">
                  {isUS
                    ? "MIN Build Your Agent Choose an industry template or start with a blank canvas. Write the instructions in plain English, pick a voice that sounds like your brand, and tune the personality until it feels right. Done before the coffee is ready. Industry Templates Custom Prompts Voice Selection."
                    : "Start from an industry template, tune the personality, and pick a voice that fits the brand. Done."}
                </p>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Industry Templates</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Custom Prompts</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Voice Selection</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 order-1 md:order-2">
              <div className="_anim-pulse-scale w-16 h-16 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
            </div>

            <div className="flex-1 order-3 hidden md:block" />
          </m.div>

          {/* Step 2: Test */}
          <m.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col md:flex-row items-center gap-8 mb-16"
          >
            <div className="flex-1 hidden md:block" />

            <div className="relative z-10">
              <div className="_anim-pulse-scale-2 w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
            </div>

            <div className="flex-1">
              <div className="bg-background rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rose-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-lg">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-600 text-xs font-bold rounded-full">INSTANT</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">2. Test Conversations</h3>
                <p className="text-muted-foreground mb-4">
                  {isUS
                    ? "Have a real conversation with your agent before any customer does. Run through 30-plus edge cases automatically. Hear the voice. Check the responses. Only move forward when it sounds exactly right. Live Preview Edge Case Testing Voice Samples."
                    : "Run real simulated calls through our testing suite. 30+ edge cases checked automatically, with live previews and voice samples."}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Live Preview</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Edge Case Testing</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Voice Samples</span>
                </div>
              </div>
            </div>
          </m.div>

          {/* Step 3: Deploy */}
          <m.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col md:flex-row items-center gap-8 mb-16"
          >
            <div className="flex-1 md:text-right order-2 md:order-1">
              <div className="bg-background rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center gap-3 mb-4 md:justify-end">
                  <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 text-xs font-bold rounded-full">1 CLICK</span>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">3. Deploy Everywhere</h3>
                <p className="text-muted-foreground mb-4">
                  {isUS
                    ? "Your agent goes live on your phone line, web presence, and API connections simultaneously. Keep your existing number or use the free one included in your plan. Phone Calls Web Widget API"
                    : "One click to go live on phone, web, SMS, and API. Instant global availability."}
                </p>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Phone Calls</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Web Widget</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">SMS & API</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 order-1 md:order-2">
              <div className="_anim-pulse-scale-3 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
            </div>

            <div className="flex-1 order-3 hidden md:block" />
          </m.div>

          {/* Step 4: Scale */}
          <m.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col md:flex-row items-center gap-8"
          >
            <div className="flex-1 hidden md:block" />

            <div className="relative z-10">
              <div className="_anim-pulse-scale-4 w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
            </div>

            <div className="flex-1">
              <div className="bg-background rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 text-xs font-bold rounded-full">UNLIMITED</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">4. Scale & Monitor</h3>
                <p className="text-muted-foreground mb-4">
                  {isUS
                    ? "Handle ten thousand concurrent calls without touching a single setting. Watch sentiment scores, call outcomes, and workflow completions in real time. The dashboard tells you what is working and where to improve. Live Dashboard Call Analytics Auto-Optimization"
                    : "Handle thousands of concurrent calls. Watch sentiment scores, call summaries, and workflow outcomes in real time, with optimization tips that improve performance as you grow."}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Live Dashboard</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Call Analytics</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black rounded text-xs">Auto-Optimization</span>
                </div>
              </div>
            </div>
          </m.div>
        </div>

        {/* Stats Strip */}
        <m.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
>
  {/* 1 */}
  <m.div whileHover={{ y: -10, scale: 1.05 }} className="relative group">
    {/* glow layer */}
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-primary/20 blur-2xl" />

    <div className="relative p-6 bg-white/80 dark:bg-black rounded-2xl border border-slate-200 dark:border-slate-700 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]">
      <div className="text-3xl font-bold text-primary mb-1">99.9%</div>
      <div className="text-sm text-muted-foreground">Uptime SLA</div>
    </div>
  </m.div>

  {/* 2 */}
  <m.div whileHover={{ y: -10, scale: 1.05 }} className="relative group">
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-primary/20 blur-2xl" />

    <div className="relative p-6 bg-white/80 dark:bg-black rounded-2xl border border-slate-200 dark:border-slate-700 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]">
      <div className="text-3xl font-bold text-primary mb-1">&lt;1s</div>
      <div className="text-sm text-muted-foreground">Response Time</div>
    </div>
  </m.div>

  {/* 3 */}
  <m.div whileHover={{ y: -10, scale: 1.05 }} className="relative group">
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-primary/20 blur-2xl" />

    <div className="relative p-6 bg-white/80 dark:bg-black rounded-2xl border border-slate-200 dark:border-slate-700 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]">
      <div className="text-3xl font-bold text-primary mb-1">10M+</div>
      <div className="text-sm text-muted-foreground">Calls Handled</div>
    </div>
  </m.div>

  {/* 4 */}
  <m.div whileHover={{ y: -10, scale: 1.05 }} className="relative group">
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-primary/20 blur-2xl" />

    <div className="relative p-6 bg-white/80 dark:bg-black rounded-2xl border border-slate-200 dark:border-slate-700 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]">
      <div className="text-3xl font-bold text-primary mb-1">12x</div>
      <div className="text-sm text-muted-foreground">ROI Improvement</div>
    </div>
  </m.div>
</m.div>
      </div>
    </section>
  );
}