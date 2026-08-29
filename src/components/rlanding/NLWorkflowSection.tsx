import { m } from "framer-motion";
import { ArrowRight, Zap, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "../landing/animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

type Stat = {
  value: string;
  label: string;
};

type CompiledWorkflowStep = {
  icon: string;
  step: string;
  desc: string;
  color: string;
};

type WorkflowStep = {
  step: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
  gradient: string;
  shadow: string;
  glow: string;
  label: string;
  tagColor: string;
};

interface NLWorkflowSectionProps {
  hero: {
    eyebrow: string;
    heading: string;
    headingHighlight: string;
    description: string;
    stats: Stat[];
    ctaText: string;
    ctaHref?: string;
    instruction: string;
    compiledWorkflow: CompiledWorkflowStep[];
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    headingHighlight: string;
    steps: WorkflowStep[];
    capabilityTags: string[];
  };
}

export default function NLWorkflowSection({
  hero,
  howItWorks,
}: NLWorkflowSectionProps) {
  const shouldReduce = useShouldReduceAnimations();

  return (
    <section
      id="nl-workflow"
      aria-label="Natural Language Workflow Automation"
      className="relative overflow-hidden py-32 cv-auto"
    >
      <div className="absolute inset-0 bg-background dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-red-700/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-700/15 to-transparent" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-0 h-[550px] w-[550px] rounded-full bg-red-600/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-rose-500/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-28 grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduce ? 0 : 0.6 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-red-700/25 bg-red-700/10 px-4 py-2 text-sm font-semibold text-red-700 dark:text-red-400">
              <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
              {hero.eyebrow}
            </div>

            <h2 className="mb-6 text-4xl font-extrabold leading-[1.08] text-foreground sm:text-5xl xl:text-6xl">
              {hero.heading}{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                {hero.headingHighlight}
              </span>
            </h2>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {hero.description}
            </p>

            <div className="mb-10 flex flex-wrap gap-6">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-extrabold leading-none text-foreground">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <a href={hero.ctaHref ?? "https://app.callacy.com/signup"}>
              <Button
                size="lg"
                className="rounded-xl bg-gradient-to-r from-red-700 to-red-800 px-8 py-5 text-base text-white shadow-xl shadow-red-700/25 hover:opacity-90"
              >
                {hero.ctaText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduce ? 0 : 0.6, delay: 0.15 }}
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/20 ring-1 ring-white/5 dark:bg-black">
              <div className="flex items-center gap-2 border-b border-white/10 bg-slate-900 px-5 py-3.5 dark:bg-black">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="ml-3 font-mono text-xs tracking-wide text-slate-400">
                  NL Workflow Builder
                </span>
                <span className="ml-auto flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  live
                </span>
              </div>

              <div className="px-6 pb-4 pt-5">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
                  Your instruction
                </p>
                <p className="text-sm font-light leading-relaxed text-slate-200 sm:text-base">
                  "{hero.instruction}"
                </p>
              </div>

              <div className="mx-6 mb-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />
                <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-red-400">
                  <Zap className="h-3.5 w-3.5" />
                  AI Compiling…
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />
              </div>

              <div className="space-y-2 px-6 pb-6">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
                  Compiled workflow — {hero.compiledWorkflow.length} steps
                </p>

                {hero.compiledWorkflow.map((item) => (
                  <div
                    key={item.step}
                    className="group flex items-center gap-3 rounded-lg border border-white/10 bg-slate-900 px-3 py-2.5 transition-colors hover:border-white/20 dark:bg-black"
                  >
                    <span className="w-6 shrink-0 text-center text-sm">
                      {item.icon}
                    </span>
                    <span
                      className={`w-14 shrink-0 font-mono text-xs font-bold ${item.color}`}
                    >
                      {item.step}
                    </span>
                    <span className="text-xs text-slate-400">{item.desc}</span>
                    <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        </div>

        <div className="mb-24">
          <div className="mb-16 text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">
              {howItWorks.eyebrow}
            </p>

            <h3 className="text-2xl font-extrabold text-foreground sm:text-3xl">
              {howItWorks.heading}{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                {howItWorks.headingHighlight}
              </span>
            </h3>
          </div>

          <m.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="relative grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          >
            <div className="absolute left-[calc(25%-12px)] right-[calc(25%-12px)] top-[28px] z-0 hidden h-px bg-gradient-to-r from-blue-400 via-violet-400 via-amber-500 to-emerald-500 opacity-25 lg:block" />

            {howItWorks.steps.map((card) => {
              const Icon = card.icon;

              return (
                <m.div
                  key={card.step}
                  variants={fadeInUp}
                  className="group relative z-10 flex h-full flex-col items-center text-center"
                >
                  <div
                    className={`relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-xl font-black text-white shadow-xl ${card.shadow} ring-4 ring-white transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl dark:ring-slate-950`}
                  >
                    {card.step}
                  </div>

                  <m.div
                    whileHover={{ y: -6 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    className={`relative flex w-full flex-1 flex-col overflow-hidden rounded-2xl border p-6 shadow-md transition-all duration-300 group-hover:shadow-xl ${card.label} ${card.glow}`}
                  >
                    <div
                      className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${card.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                    />

                    <span
                      className={`pointer-events-none absolute -bottom-3 -right-2 select-none text-8xl font-black leading-none opacity-[0.07] ${card.tagColor}`}
                    >
                      {card.step}
                    </span>

                    <div
                      className={`relative z-10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-lg`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <p
                      className={`mb-2 text-[10px] font-extrabold uppercase tracking-widest ${card.tagColor}`}
                    >
                      Step {card.step}
                    </p>

                    <h3 className="mb-2 text-base font-bold leading-snug text-foreground">
                      {card.title}
                    </h3>

                    <p className="relative z-10 text-sm leading-relaxed text-muted-foreground">
                      {card.desc}
                    </p>

                    <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-white/70 px-2.5 py-1 text-[10px] font-medium text-foreground/70 dark:bg-slate-950/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </m.div>
                </m.div>
              );
            })}
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <ul
            role="list"
            aria-label="Natural Language Workflow Automation features"
            className="m-0 flex list-none flex-wrap justify-center gap-3 p-0"
          >
            {howItWorks.capabilityTags.map((tag) => (
              <li
                key={tag}
                className="inline-flex items-center rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-foreground/75 shadow-sm transition-all duration-200 hover:border-red-700/40 hover:text-red-700 dark:bg-slate-900"
              >
                {tag}
              </li>
            ))}
          </ul>
        </m.div>
      </div>
    </section>
  );
}