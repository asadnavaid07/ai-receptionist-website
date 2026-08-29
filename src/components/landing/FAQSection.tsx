import { m } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_CATEGORIES, usFAQ_CATEGORIES, ukFAQ_CATEGORIES, caFAQ_CATEGORIES } from "./faqData";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
  isUK?: boolean;
  isCA?: boolean;
  activeFaqCategory: number;
  setActiveFaqCategory: (idx: number) => void;
}

export default function FAQSection({ isUS, isUK = false, isCA = false, activeFaqCategory, setActiveFaqCategory }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const categories = isCA ? caFAQ_CATEGORIES : isUK ? ukFAQ_CATEGORIES : isUS ? usFAQ_CATEGORIES : FAQ_CATEGORIES;

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions about Callacy AI"
      className="py-24 cv-auto relative overflow-hidden dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed"
    >
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="text-center mb-14"
        >
          <m.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-700/10 border border-red-700/20 text-red-700 dark:text-red-400 text-sm font-medium mb-5">
            <span>{isCA ? "Questions From Canadian Business Owners" : "Got Questions?"}</span>
          </m.div>
          <m.h3 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
            {isCA ? "Frequently Asked" : isUK ? "Frequently Asked" : isUS ? "Frequently Asked Questions" : "What Operators Always"}{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              {isCA ? "Questions" : isUK ? "Questions" : isUS ? "Frequently Asked Questions" : "Want to Know First"}
            </span>
          </m.h3>
          <m.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {isCA
              ? "Quick, honest answers on calls, languages, privacy, and getting your Canadian front desk live."
              : isUK
              ? "Quick, honest answers on calling, automation, features, and getting set up."
              : isUS
              ? "Quick answers on calling, automation, business features, and getting started."
              : "Plain answers on calls, automations, business features, and what setup actually looks like"}
          </m.p>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat, idx) => (
            <button
  key={idx}
  onClick={() => setActiveFaqCategory(idx)}
  className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border overflow-hidden group ${
    activeFaqCategory === idx
      ? "bg-gradient-to-r from-red-700 to-red-800 text-white border-transparent shadow-lg shadow-red-900/20"
      : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-red-700/40 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]"
  }`}
>
  {/* glow layer */}
  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-red-500/10 blur-xl" />

  <span className="relative flex items-center gap-2">
    <span>{cat.icon}</span>
    {cat.label}
  </span>
</button>
            ))}
          </div>

          {/* Active Category Questions */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            <Accordion type="single" collapsible className="w-full" defaultValue="cat-item-0">
              {categories[activeFaqCategory].items.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`cat-item-${index}`}
                  className="border-b border-border last:border-0"
                >
                  <AccordionTrigger className="text-left hover:no-underline px-6 py-5 hover:bg-muted/30 transition-colors font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground px-6 pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Bottom stats row */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: "20+", label: "Platform Features" },
              { value: "30 min", label: "Avg. Setup Time" },
              { value: "24/7", label: "AI Call Coverage" },
              { value: "100%", label: "White-label Ready" },
            ].map((stat, i) => (
              <div
  key={i}
  className="relative group text-center p-4 rounded-xl bg-muted/30 border border-border transition-all duration-300 hover:scale-105 hover:border-red-500/40 hover:shadow-[0_0_25px_rgba(220,38,38,0.15)]"
>
  {/* glow layer */}
  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-red-500/10 blur-2xl rounded-xl" />

  <div className="relative">
    <div className="text-2xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent mb-1">
      {stat.value}
    </div>
    <div className="text-xs text-muted-foreground">
      {stat.label}
    </div>
  </div>
</div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}