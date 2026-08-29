import { m } from "framer-motion";
import {
  Clock,
  Sparkles,
  MessageSquare,
  Zap,
  Globe,
  LucideIcon,
} from "lucide-react";
import { fadeInUp, getStaggerAnimation } from "../landing/animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

type ProductionStep = {
  number: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  gradient: string;
  badgeClass: string;
  direction: string;
};

type ProductionStat = {
  value: string;
  label: string;
};

interface ProductionSectionProps {
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  description: string;
  steps: ProductionStep[];
  stats: ProductionStat[];
}

export default function ProductionSection({
  eyebrow,
  heading,
  headingHighlight,
  description,
  steps,
  stats,
}: ProductionSectionProps) {
  const shouldReduce = useShouldReduceAnimations();

  return (
    <section
      id="how-it-works"
      className="overflow-hidden py-24 cv-auto dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="mb-16 text-center"
        >
          <m.span
            variants={fadeInUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
          >
            <Clock className="h-4 w-4" />
            {eyebrow}
          </m.span>

          <m.h2
            variants={fadeInUp}
            className="mb-4 text-3xl font-bold sm:text-4xl"
          >
            {heading}{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              {headingHighlight}
            </span>
          </m.h2>

          <m.p
            variants={fadeInUp}
            className="mx-auto max-w-2xl text-lg text-muted-foreground"
          >
            {description}
          </m.p>
        </m.div>

        <div className="relative">
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-1 -translate-x-1/2 bg-gradient-to-b from-red-700 to-red-800 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLeft = step.direction === "left";

            return (
              <m.div
                key={step.number}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: shouldReduce ? 0 : 0.6 }}
                className={`relative mb-16 flex flex-col items-center gap-8 md:flex-row ${
                  index === steps.length - 1 ? "mb-0" : ""
                }`}
              >
                {isLeft ? (
                  <>
                    <div className="order-2 flex-1 md:order-1 md:text-right">
                      <StepCard step={step} align="right" />
                    </div>

                    <TimelineCircle step={step} />

                    <div className="order-3 hidden flex-1 md:block" />
                  </>
                ) : (
                  <>
                    <div className="hidden flex-1 md:block" />

                    <TimelineCircle step={step} />

                    <div className="flex-1">
                      <StepCard step={step} align="left" />
                    </div>
                  </>
                )}
              </m.div>
            );
          })}
        </div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 gap-6 text-center md:grid-cols-4"
        >
          {stats.map((stat) => (
            <m.div
              key={stat.label}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group relative"
            >
              <div className="absolute inset-0 rounded-2xl bg-primary/20 opacity-0 blur-2xl transition duration-300 group-hover:opacity-100" />

              <div className="relative rounded-2xl border border-slate-200 bg-white/80 p-6 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)] dark:border-slate-700 dark:bg-black">
                <div className="mb-1 text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}

function TimelineCircle({ step }: { step: ProductionStep }) {
  return (
    <div className="relative z-10 order-1 md:order-2">
      <div
        className={`_anim-pulse-scale flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${step.gradient} border-4 border-white shadow-xl dark:border-slate-900`}
      >
        <span className="text-2xl font-bold text-white">{step.number}</span>
      </div>
    </div>
  );
}

function StepCard({
  step,
  align,
}: {
  step: ProductionStep;
  align: "left" | "right";
}) {
  const Icon = step.icon;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-background p-6 shadow-xl transition-all hover:shadow-2xl dark:border-slate-700">
      <div
        className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${step.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div
        className={`mb-4 flex items-center gap-3 ${
          align === "right" ? "md:justify-end" : ""
        }`}
      >
        {align === "right" && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${step.badgeClass}`}
          >
            {step.badge}
          </span>
        )}

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${step.gradient} shadow-lg`}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>

        {align === "left" && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${step.badgeClass}`}
          >
            {step.badge}
          </span>
        )}
      </div>

      <h3 className="mb-2 text-2xl font-bold">
        {step.number}. {step.title}
      </h3>

      <p className="mb-4 text-muted-foreground">{step.description}</p>

      <div
        className={`flex flex-wrap gap-2 ${
          align === "right" ? "md:justify-end" : ""
        }`}
      >
        {step.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-slate-100 px-2 py-1 text-xs dark:bg-black"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}