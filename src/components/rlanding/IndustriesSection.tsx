import { m } from "framer-motion";
import { Link } from "wouter";
import { Sparkles, LucideIcon } from "lucide-react";
import {
  fadeInUp,
  staggerContainer,
  getStaggerAnimation,
} from "../landing/animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

type PrimaryIndustry = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  href: string;
  description: string;
  color: string;
  features: string[];
};

type IndustryCard = {
  name: string;
  href: string;
  icon: LucideIcon;
  description: string;
  color: string;
};

interface IndustriesSectionProps {
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  description: string;
  primaryIndustries: PrimaryIndustry[];
  connectingLine: string;
  industries: IndustryCard[];
}

export default function IndustriesSection({
  eyebrow,
  heading,
  headingHighlight,
  description,
  primaryIndustries,
  connectingLine,
  industries,
}: IndustriesSectionProps) {
  const shouldReduce = useShouldReduceAnimations();

  return (
    <section id="industries" className="relative overflow-hidden py-24 cv-auto">
      <div className="absolute inset-0 bg-background dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-700/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-rose-500/5 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            <Sparkles className="h-4 w-4" />
            {eyebrow}
          </m.span>

          <m.h3
            variants={fadeInUp}
            className="mb-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl"
          >
            {heading}{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              {headingHighlight}
            </span>
          </m.h3>

          <m.p
            variants={fadeInUp}
            className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300"
          >
            {description}
          </m.p>
        </m.div>

        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid gap-8 md:grid-cols-3"
        >
          {primaryIndustries.map((industry) => {
            const Icon = industry.icon;

            return (
              <m.div
                key={industry.title}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Link href={industry.href} className="block h-full">
                  <div className="group relative h-full cursor-pointer">
                    <div
                      className={`absolute -inset-2 rounded-[2rem] bg-gradient-to-r ${
                        industry.color === "rose"
                          ? "from-rose-500/20 to-orange-500/20"
                          : industry.color === "amber"
                            ? "from-amber-500/20 to-yellow-500/20"
                            : "from-blue-500/20 to-cyan-500/20"
                      } opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div className="relative h-full overflow-hidden rounded-3xl border border-slate-200 shadow-sm transition-all duration-500 hover:shadow-2xl dark:border-white/10">
                      <div
                        className={`h-2 w-full bg-gradient-to-r ${
                          industry.color === "rose"
                            ? "from-rose-500 to-orange-500"
                            : industry.color === "amber"
                              ? "from-amber-500 to-yellow-500"
                              : "from-blue-500 to-cyan-500"
                        }`}
                      />

                      <div className="p-8">
                        <div className="mb-6 flex items-center gap-4">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                              industry.color === "rose"
                                ? "bg-rose-50 text-rose-600 dark:bg-rose-500/10"
                                : industry.color === "amber"
                                  ? "bg-amber-50 text-amber-600 dark:bg-amber-500/10"
                                  : "bg-blue-50 text-blue-600 dark:bg-blue-500/10"
                            }`}
                          >
                            <Icon className="h-6 w-6" />
                          </div>

                          <div>
                            <h3 className="text-xl font-bold leading-tight text-slate-900 dark:text-white">
                              {industry.title}
                            </h3>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                              {industry.subtitle}
                            </p>
                          </div>
                        </div>

                        <p className="mb-8 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {industry.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {industry.features.map((feature) => (
                            <span
                              key={feature}
                              className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:border-white/5 dark:bg-white/5 dark:text-slate-300"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </m.div>
            );
          })}
        </m.div>

        <p className="p-5 text-center text-slate-600 dark:text-slate-300">
          {connectingLine}
        </p>

        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          {industries.map((item) => {
            const Icon = item.icon;

            return (
              <m.div
                key={item.href}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
              >
                <Link href={item.href}>
                  <a className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm transition-all duration-300 hover:border-primary/30 dark:border-white/10 dark:bg-white/5">
                    <div className="flex flex-col items-center justify-center gap-4">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg shadow-black/10`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>

                      <div>
                        <h4 className="mb-1 text-center text-sm font-bold text-slate-900 dark:text-white">
                          {item.name}
                        </h4>
                        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </Link>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}