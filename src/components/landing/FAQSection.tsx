import { useState } from "react";
import { m } from "framer-motion";
import { FAQ_CATEGORIES, usFAQ_CATEGORIES } from "./faqData";
import { fadeInUp, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
  activeFaqCategory: number;
  setActiveFaqCategory: (idx: number) => void;
}

export default function FAQSection({ isUS, activeFaqCategory, setActiveFaqCategory }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const categories = isUS ? usFAQ_CATEGORIES : FAQ_CATEGORIES;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions about Callacy AI"
      className="py-24 cv-auto relative overflow-hidden"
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
            <span>Got Questions?</span>
          </m.div>
          <m.h3 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
            Everything You Were Going{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              to Ask Anyway
            </span>
          </m.h3>
          <m.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Quick answers on calling, automation, business features, and getting started.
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
                onClick={() => { setActiveFaqCategory(idx); setOpenIndex(0); }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  activeFaqCategory === idx
                    ? "bg-gradient-to-r from-red-700 to-red-800 text-white border-transparent shadow-lg shadow-red-900/20"
                    : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-red-700/40"
                }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ items — custom accordion, no Radix scrollHeight reads */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            {categories[activeFaqCategory].items.map((faq, index) => (
              <div key={index} className="border-b border-border last:border-0">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  aria-expanded={openIndex === index}
                  className="w-full text-left flex items-center justify-between px-6 py-5 hover:bg-muted/30 transition-colors font-medium"
                >
                  <span>{faq.question}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16" height="16" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    className="ml-4 shrink-0 text-muted-foreground transition-transform duration-200"
                    style={{ transform: openIndex === index ? "rotate(180deg)" : "rotate(0deg)" }}
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="text-muted-foreground px-6 pb-5 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom stats row */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: "20+", label: "Platform Features" },
              { value: "30 min", label: "Avg. Setup Time" },
              { value: "24/7", label: "AI Call Coverage" },
              { value: "100%", label: "White-label Ready" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-muted/30 border border-border">
                <div className="text-2xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
