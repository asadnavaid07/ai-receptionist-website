import { m } from "framer-motion";
import { HelpCircle, Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_CATEGORIES, usFAQ_CATEGORIES, ukFAQ_CATEGORIES, caFAQ_CATEGORIES } from "./faqData";
import { fadeInUp, staggerContainer, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
  isUK?: boolean;
  isCA?: boolean;
  activeFaqCategory: number;
  setActiveFaqCategory: (idx: number) => void;
}

const STATS = [
  { value: "20+", label: "Platform Features" },
  { value: "30 min", label: "Avg. Setup Time" },
  { value: "24/7", label: "AI Call Coverage" },
  { value: "100%", label: "White-label Ready" },
];

export default function FAQSection({
  isUS,
  isUK = false,
  isCA = false,
  activeFaqCategory,
  setActiveFaqCategory,
}: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const categories = isCA
    ? caFAQ_CATEGORIES
    : isUK
      ? ukFAQ_CATEGORIES
      : isUS
        ? usFAQ_CATEGORIES
        : FAQ_CATEGORIES;

  /* Split rather than duplicated. The previous version put the full string in
     both halves for isUS, so the heading read "Frequently Asked Questions
     Frequently Asked Questions" on every US page. */
  const headingLead = isUS || isUK || isCA ? "Frequently Asked" : "What Operators Always";
  const headingAccent = isUS || isUK || isCA ? "Questions" : "Want to Know";

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions about Callacy AI"
      className="py-16 cv-auto relative overflow-hidden dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="text-center mb-10"
        >
          <m.span
            variants={fadeInUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-gradient-to-r from-red-700/10 to-red-800/10 px-4 py-2 text-sm font-medium text-primary"
          >
            <HelpCircle className="h-4 w-4" />
            {isCA ? "Questions From Canadian Business Owners" : "Got Questions?"}
          </m.span>

          <m.h3
            variants={fadeInUp}
            className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-[2.75rem] dark:text-white"
          >
            {headingLead}{" "}
            <span className="bg-gradient-to-r from-red-600 to-rose-700 bg-clip-text text-transparent">
              {headingAccent}
            </span>
          </m.h3>

          <m.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {isCA
              ? "Quick, honest answers on calls, languages, privacy, and getting your Canadian front desk live."
              : isUK
                ? "Quick, honest answers on calling, automation, features, and getting set up."
                : isUS
                  ? "Quick answers on calling, automation, business features, and getting started."
                  : "Plain answers on calls, automations, business features, and what setup actually looks like."}
          </m.p>
        </m.div>

        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {/* Category tabs. The heavy blur-glow layer is gone - the active pill
              carries the emphasis on its own, so the inactive ones stay quiet
              instead of all lighting up under the cursor. */}
          <m.div
            variants={fadeInUp}
            role="tablist"
            aria-label="FAQ categories"
            className="mb-8 flex flex-wrap justify-center gap-2"
          >
            {categories.map((cat, idx) => {
              const active = activeFaqCategory === idx;
              return (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFaqCategory(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${
                    active
                      ? "border-transparent bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md shadow-red-900/20"
                      : "border-slate-200 bg-white/70 text-slate-600 hover:border-red-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-red-500/40 dark:hover:text-white"
                  }`}
                >
                  <span aria-hidden>{cat.icon}</span>
                  {cat.label}
                </button>
              );
            })}
          </m.div>

          {/* Each question is its own card rather than rows inside one slab -
              the open one lifts clear of the others instead of the whole block
              changing height around an invisible divider. `key` on the
              Accordion resets the open item when the category changes, so a
              new tab never opens mid-list. */}
          <m.div variants={fadeInUp}>
            <Accordion
              key={activeFaqCategory}
              type="single"
              collapsible
              className="w-full space-y-3"
              defaultValue="cat-item-0"
            >
              {categories[activeFaqCategory].items.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`cat-item-${index}`}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors duration-300 hover:border-red-300 data-[state=open]:border-red-300 data-[state=open]:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-red-500/30 dark:data-[state=open]:border-red-500/40"
                >
                  <AccordionTrigger className="gap-4 px-5 py-4 text-left text-[15px] font-semibold text-slate-900 hover:no-underline [&>svg]:hidden dark:text-white">
                    <span className="flex-1">{faq.question}</span>
                    {/* Own indicator, since the trigger's default chevron is
                        hidden above: a plus that rotates into a minus. */}
                    <span
                      aria-hidden
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:border-red-600 group-data-[state=open]:bg-red-600 group-data-[state=open]:text-white dark:border-white/15 dark:text-slate-400"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </m.div>

          {/* Stats strip, matched to the one under the testimonials heading so
              the two read as the same component. */}
          <m.dl
            variants={fadeInUp}
            className="mt-10 grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm sm:grid-cols-4 sm:divide-y-0 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-5 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block bg-gradient-to-r from-red-600 to-rose-700 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </m.dl>
        </m.div>
      </div>
    </section>
  );
}
