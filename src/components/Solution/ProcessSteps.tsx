import { motion } from "framer-motion";

interface ProcessStep {
  num: string;
  title: string;
  desc: string;
  color: string;
  border: string;
  bg: string;
}

interface ProcessStepsProps {
  steps: ProcessStep[];
}

export default function ProcessSteps({
  steps,
}: ProcessStepsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map((step, index) => (
        <motion.div
          key={step.num}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 }}
          whileHover={{ y: -6 }}
          className={`
            group relative overflow-hidden rounded-2xl border
            ${step.border} ${step.bg}
            flex flex-col justify-center items-center
            p-6 transition-all duration-300
            hover:shadow-xl
          `}
        >
          {/* Background Number */}
          <span
            className={`absolute ${step.bg} -bottom-3 -right-2 text-8xl font-black opacity-[0.06] ${step.color}`}
          >
            {step.num}
          </span>

          {/* Step Badge */}
          <div
            className={`
              w-14 h-14 rounded-2xl flex items-center justify-center
              mb-5 font-black text-lg border
              ${step.border}
              bg-background
              ${step.color}
            `}
          >
            {step.num}
          </div>

          <p
            className={`text-xs font-extrabold uppercase tracking-widest mb-2 ${step.color}`}
          >
            Step {step.num}
          </p>

          <h3 className="text-lg font-bold mb-3 text-foreground">
            {step.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {step.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
}