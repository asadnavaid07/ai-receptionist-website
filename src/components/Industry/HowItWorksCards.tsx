import { motion } from "framer-motion";
import { ReactNode } from "react";

interface HowItWorksItem {
  id: number;
  icon: ReactNode;
  title: string;
  description: string;
}

interface HowItWorksCardsProps {
  items: HowItWorksItem[];
}

export default function HowItWorksCards({
  items,
}: HowItWorksCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative items-stretch">
      {items.map((step, index) => {
        const palette = [
          {
            gradient: "from-blue-500 to-indigo-600",
            shadow: "shadow-blue-500/30",
            glow: "group-hover:shadow-blue-500/20",
            tag: "text-blue-600 dark:text-blue-400",
            bg: "bg-blue-50/70 dark:bg-blue-950/20",
          },
          {
            gradient: "from-violet-500 to-purple-600",
            shadow: "shadow-violet-500/30",
            glow: "group-hover:shadow-violet-500/20",
            tag: "text-violet-600 dark:text-violet-400",
            bg: "bg-violet-50/70 dark:bg-violet-950/20",
          },
          {
            gradient: "from-emerald-500 to-teal-500",
            shadow: "shadow-emerald-500/30",
            glow: "group-hover:shadow-emerald-500/20",
            tag: "text-emerald-600 dark:text-emerald-400",
            bg: "bg-emerald-50/70 dark:bg-emerald-950/20",
          },

        ];

        const p = palette[index % palette.length];

        return (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -6 }}
            className={`
              group relative flex h-full flex-col items-center overflow-hidden rounded-2xl
              border border-border/60 ${p.bg}
              p-7 text-center
              shadow-md hover:shadow-xl ${p.glow}
              transition-all duration-300
            `}
          >
           

            <span
              className={`absolute -bottom-4 -right-2 text-8xl font-black leading-none select-none opacity-[0.07] ${p.tag}`}
            >
              {String(step.id).padStart(2, "0")}
            </span>

            <div
              className={`
                relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl
                bg-gradient-to-br ${p.gradient}
                text-white shadow-xl ${p.shadow}
                ring-4 ring-white dark:ring-slate-950
                transition-transform duration-300 group-hover:scale-110
              `}
            >
              {step.icon}
            </div>

            <p
              className={`mb-2 text-[10px] font-extrabold uppercase tracking-widest ${p.tag}`}
            >
              Step {String(step.id).padStart(2, "0")}
            </p>

            <h3 className="relative z-10 mb-3 text-xl font-bold leading-snug text-foreground">
              {step.title}
            </h3>

            <p className="relative z-10 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}