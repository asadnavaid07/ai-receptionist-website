import { m } from "framer-motion";
import {
  Sparkles,
  Calendar,
  Zap,
  MessageSquare,
  Shield,
  Play,
  Check,
  Phone,
  GitBranch,
  PhoneIncoming,
  PhoneOutgoing,
  Plug,
  LucideIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { fadeInUp, staggerContainer, getAnimation } from "../landing/animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

type TemplateItem = {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
};

type FlowNode = {
  icon: LucideIcon;
  title: string;
  desc?: string;
  badge?: string;
  color: string;
  boxClass: string;
};

type OutcomeItem = {
  icon: LucideIcon;
  label: string;
  className: string;
  iconClassName: string;
};

type FeatureCard = {
  icon: LucideIcon;
  title: string;
  desc: string;
  iconGradient: string;
  hoverBorder: string;
  hoverShadow: string;
  glow: string;
};

interface WorkflowsSectionProps {
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  description: string;
  leftTemplates: TemplateItem[];
  rightTemplates: TemplateItem[];
  flow: {
    title: string;
    status: string;
    trigger: FlowNode;
    greeting: FlowNode;
    intent: FlowNode;
    outcomes: OutcomeItem[];
  };
  featureCards: FeatureCard[];
}

export default function WorkflowsSection({
  eyebrow,
  heading,
  headingHighlight,
  description,
  leftTemplates,
  rightTemplates,
  flow,
  featureCards,
}: WorkflowsSectionProps) {
  const shouldReduce = useShouldReduceAnimations();

  return (
    <section id="workflows" className="relative overflow-hidden py-24 cv-auto">
      <div className="absolute inset-0 bg-background dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            {eyebrow}
          </span>

          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            {heading}{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
              {headingHighlight}
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {description}
          </p>
        </m.div>

        <div className="mb-16 grid items-center gap-8 lg:grid-cols-3">
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {leftTemplates.map((item) => {
              const Icon = item.icon;

              return (
                <m.div
                  key={item.title}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-xl border border-slate-200 bg-background p-4 shadow-lg backdrop-blur dark:border-slate-700"
                >
                  <div
                    className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${item.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg transition-transform group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </m.div>
              );
            })}
          </m.div>

          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.02,
              rotateX: 4,
              rotateY: -4,
              boxShadow: "0px 30px 80px rgba(255, 0, 0, 0.15)",
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
            }}
            className="relative will-change-transform"
          >
            <div className="rounded-3xl border-2 border-primary/20 bg-background p-8 shadow-2xl backdrop-blur">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>

                <span className="text-xs font-medium text-muted-foreground">
                  {flow.title}
                </span>
              </div>

              <div className="space-y-4">
                <div
                  className={`_anim-shadow flex items-center gap-3 rounded-xl p-3 text-white ${flow.trigger.boxClass}`}
                >
                  <Play className="h-5 w-5" />
                  <span className="font-medium">{flow.trigger.title}</span>
                  <span className="ml-auto rounded bg-white/20 px-2 py-1 text-xs">
                    {flow.trigger.badge}
                  </span>
                </div>

                <div className="flex justify-center">
                  <div className="_anim-scaley h-6 w-0.5 bg-gradient-to-b from-red-700 to-red-800" />
                </div>

                {[flow.greeting, flow.intent].map((node) => {
                  const Icon = node.icon;

                  return (
                    <div
                      key={node.title}
                      className={`flex items-center gap-3 rounded-xl border p-3 ${node.boxClass}`}
                    >
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${node.color}`}
                      >
                        <Icon className="h-4 w-4 text-white" />
                      </div>

                      <div className="flex-1">
                        <span className="text-sm font-medium">{node.title}</span>
                        <p className="text-xs text-muted-foreground">
                          {node.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}

                <div className="grid grid-cols-2 gap-3">
                  {flow.outcomes.map((outcome) => {
                    const Icon = outcome.icon;

                    return (
                      <m.div
                        key={outcome.label}
                        whileHover={{ scale: 1.05 }}
                        className={`rounded-lg border p-2 text-center ${outcome.className}`}
                      >
                        <Icon
                          className={`mx-auto mb-1 h-4 w-4 ${outcome.iconClassName}`}
                        />
                        <span className={`text-xs font-medium ${outcome.iconClassName}`}>
                          {outcome.label}
                        </span>
                      </m.div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-red-700/20 to-red-800/20 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-gradient-to-br from-pink-500/20 to-orange-500/20 blur-2xl" />
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {rightTemplates.map((item) => {
              const Icon = item.icon;

              return (
                <m.div
                  key={item.title}
                  whileHover={{ scale: 1.02, x: -5 }}
                  className="group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-xl border border-slate-200 bg-background p-4 shadow-lg backdrop-blur dark:border-slate-700"
                >
                  <div
                    className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${item.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg transition-transform group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </m.div>
              );
            })}
          </m.div>
        </div>

        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid gap-8 md:grid-cols-3"
        >
          {featureCards.map((card) => {
            const Icon = card.icon;

            return (
              <m.div
                key={card.title}
                variants={fadeInUp}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                  boxShadow: card.hoverShadow,
                }}
                className="relative"
              >
                <div
                  className={`absolute inset-0 -z-10 rounded-xl opacity-0 blur-2xl transition-opacity duration-300 hover:opacity-100 ${card.glow}`}
                />

                <Card
                  className={`h-full border-slate-200 bg-background backdrop-blur transition-all duration-300 dark:border-slate-700 ${card.hoverBorder}`}
                >
                  <CardHeader>
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.iconGradient}`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>

                    <CardTitle className="text-lg">{card.title}</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <CardDescription className="text-base">
                      {card.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}