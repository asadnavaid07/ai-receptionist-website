// components/IndustryCards.tsx

import { motion as m } from "framer-motion";
import { Link } from "wouter";
import type { ElementType } from "react";

interface IndustryCard {
  // Accepts both lucide-react icons and react-icons (e.g. FaTooth).
  icon: ElementType;
  title: string;
  description: string;
  gradient?: string;
  slug: string;
}

interface IndustryCardsProps {
  items: IndustryCard[];
  fadeInUp: any;
  staggerContainer: any;
}

export default function IndustryCards({
  items,
  fadeInUp,
  staggerContainer,
}: IndustryCardsProps) {
  return (
    <m.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={staggerContainer}
      className="grid md:grid-cols-3 gap-8"
    >
      {items.map((item, index) => {
        const Icon = item.icon;
        const gradient = item.gradient ?? "from-violet-500 to-purple-600";

        return (
          <m.div
            key={index}
            variants={fadeInUp}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Link href={item.slug} className="block h-full">
              <div className="h-full relative group cursor-pointer">
                <div
                  className={`absolute -inset-2 bg-gradient-to-r ${gradient} rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />

                <div className="h-full relative rounded-3xl border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-black shadow-sm hover:shadow-2xl transition-all duration-500">
                  <div
                    className={`h-2 w-full bg-gradient-to-r ${gradient}`}
                  />

                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${gradient} text-white`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </m.div>
        );
      })}
    </m.div>
  );
}