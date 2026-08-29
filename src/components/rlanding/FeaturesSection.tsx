import { m } from "framer-motion";
import { Link } from "wouter";
import {
  Zap,
  AlertTriangle,
  TrendingUp,
  BellRing,
  Calendar,
  Headphones,
  Ticket,
  ArrowRight,
  GitBranch,
  Shield,
  LucideIcon,
} from "lucide-react";
import { fadeInUp, getAnimation } from "../landing/animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

type ActionItem = {
  icon: LucideIcon;
  trigger: string;
  action: string;
  color: string;
};

type CapabilityItem = {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor: string;
};

interface FeaturesSectionProps {
  badgeText: string;
  headingOne: string;
  headingOneHighlight: string;
  headingTwo?: string;
  headingTwoHighlight?: string;
  description: string;
  actionIntroText: string;
  reinforcementText: string;
  reinforcementHeading: string;
  reinforcementHighlight: string;

  actionItems: ActionItem[];
  capabilityItems: CapabilityItem[];
}
const defaultActionItems: ActionItem[] = [
  {
    icon: AlertTriangle,
    trigger: "Hints at canceling",
    action:
      "A ticket opens, and the right person on your team gets a heads-up before the call even ends.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: TrendingUp,
    trigger: "Sounds like a high-value lead",
    action:
      "Your sales team gets an instant alert so they can step in at exactly the right moment.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: BellRing,
    trigger: "Gets frustrated or urgent",
    action:
      "The call escalates live. A human takes over with full context, no awkward handoff.",
    color: "from-red-500 to-rose-500",
  },
  {
    icon: Calendar,
    trigger: "Wants to book something",
    action:
      "The appointment is added straight to your calendar. Confirmed, locked in, done.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Headphones,
    trigger: "Calls when no one is around",
    action:
      "Callacy steps in seamlessly. A human can always jump in. It is just never required.",
    color: "from-gray-400 to-gray-500",
  },
  {
    icon: Ticket,
    trigger: "Reports a problem",
    action:
      "The details are logged, and a follow-up is automatically sent through the appropriate channel.",
    color: "from-purple-500 to-violet-500",
  },
];

const defaultCapabilityItems: CapabilityItem[] = [
  {
    href: "/voice-workflow-automation",
    icon: GitBranch,
    title: "Voice Workflow Automation",
    description:
      "Every call automatically triggers the next action. Bookings, tickets, and alerts are all handled as soon as intent is clear.",
    iconColor: "from-red-700 to-red-800",
  },
  {
    href: "/missed-call-automation",
    icon: Headphones,
    title: "Missed Call Automation",
    description:
      "Calls that miss your team don't go anywhere quiet. Callacy picks up the way you would if you were sitting at the front desk yourself.",
    iconColor: "from-purple-500 to-violet-500",
  },
  {
    href: "/white-label-ai-calling",
    icon: Shield,
    title: "White-Label AI Calling",
    description:
      "Launch your own branded voice platform built on top of ours. Ready to deploy, ready to resell.",
    iconColor: "from-blue-500 to-cyan-500",
  },
];

export default function FeaturesSection({
    badgeText,
  headingOne,
  headingOneHighlight,
  headingTwo,
  headingTwoHighlight,
  description,
  actionIntroText,
  reinforcementText,
  reinforcementHeading,
  reinforcementHighlight,
  actionItems,
  capabilityItems,
}: FeaturesSectionProps) {
  const shouldReduce = useShouldReduceAnimations();

  return (
    <section
      id="features"
      aria-label="From Conversation to Action – Callacy AI Core Features"
      className="relative overflow-hidden bg-background py-24 cv-auto dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-gradient-to-r from-red-700/10 to-red-800/10 px-4 py-2 text-sm font-medium text-primary">
            <Zap className="h-4 w-4" />
            {badgeText}
          </span>

          <h2 className="mb-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            {headingOne}{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
              {headingOneHighlight}
            </span>
          </h2>

          <h2 className="mb-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            {headingTwo}{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
              {headingTwoHighlight}
            </span>
          </h2>

          <p className="mx-auto max-w-3xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
            {description}
          </p>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {actionIntroText}
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {actionItems.map((item, i) => {
              const Icon = item.icon;

              return (
                <m.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(0.1 * i, 0.2) }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-slate-300 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20"
                >
                  <div
                    className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${item.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-0 transition-opacity group-hover:opacity-5`}
                  />

                  <div className="relative flex flex-col items-center justify-center gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-center font-medium text-slate-900 dark:text-white">
                        {item.trigger}
                      </p>

                      <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                        {item.action}
                      </p>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <div className="inline-block rounded-2xl border border-primary/20 bg-gradient-to-r from-red-700/5 via-red-800/5 to-pink-500/5 p-6 dark:from-red-700/10 dark:via-red-800/10 dark:to-pink-500/10">
            <p className="mb-2 text-lg text-slate-500 dark:text-slate-400">
              {reinforcementText}
            </p>

            <p className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {reinforcementHeading}{" "}
              <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
                {reinforcementHighlight}
              </span>
            </p>
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid gap-4 md:grid-cols-3"
        >
          {capabilityItems.map((item, i) => {
            const Icon = item.icon;

            return (
              <Link href={item.href} key={i}>
                <div className="group relative flex h-[200px] cursor-pointer flex-col items-start justify-center overflow-hidden rounded-2xl border border-slate-200 p-5 transition-all hover:border-primary/50 hover:shadow-lg dark:border-slate-700">
                  <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-red-600 to-red-800 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="mb-2 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconColor}`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>

                    <h3 className="font-semibold transition-colors group-hover:text-primary">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>

                  <div className="mt-3 flex items-center text-sm font-medium text-primary">
                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}