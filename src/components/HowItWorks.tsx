import { motion } from "framer-motion";
import {
  MessageSquare,
  Clock,
  Braces,
  Phone,
  CheckSquare,
  Zap,
} from "lucide-react";

const steps = [
  {
    no: "01",
    side: "left",
    icon: MessageSquare,
    title: "Describe in Plain English",
    text: "Write your workflow like you'd explain it to a colleague. No code, no flowchart — just natural language.",
  },
  {
    no: "02",
    side: "right",
    icon: Braces,
    title: "AI Compiles the Plan",
    text: "Our AI extracts tasks, schedules, entities, and logic — then builds a structured execution plan in seconds.",
  },
  {
    no: "03",
    side: "left",
    icon: Clock,
    title: "Auto-Schedules & Runs",
    text: "One-time or recurring — your workflow fires automatically in any timezone, on your exact schedule. Daily, weekly, or a specific date and time.",
  },
  {
    no: "04",
    side: "right",
    icon: Phone,
    title: "Real Calls & Actions",
    text: "AI agents place real outbound calls, book appointments, send follow-ups, and update your CRM — hands-free.",
  },
];

const pills = [
  "Real outbound calls",
  "Recurring schedules",
  "Calendar booking",
  "SMS follow-ups",
  "Lead filtering",
  "CRM sync",
  "Multi-step logic",
  "Timezone aware",
  "Zero code required",
  "Sub–60s compile",
];

interface Step {
  no: string;
  side: string;
  icon: React.ElementType;
  title: string;
  text: string;
}

function StepCard({ step, isLeft, index }: { step: Step; isLeft: boolean; index: number }) {
  const Icon = step.icon;

const clipPath = isLeft
  ? "polygon(0 0, 100% 0, 100% 80%, 85% 100%, 0 100%, 0 23%)"
  : "polygon(17% 0, 100% 0, 100% 80%, 85% 100%, 0 100%, 0 23%)";
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
      style={{ filter: "drop-shadow(0 0 18px rgba(220,38,38,0.75))" }}
    >
      {/* Floating icon box — sits outside the clip-path div */}
      <div
        className={`absolute z-30 flex h-12 w-12 items-center justify-center rounded-xl
          ${isLeft ? "-left-3 -top-3" : "-right-3 -top-3"}`}
        style={{
          background: "linear-gradient(135deg, #2a0000 0%, #0d0000 100%)",
          border: "1.5px solid rgba(220,38,38,0.9)",
          boxShadow: "0 0 12px rgba(220,38,38,0.6), inset 0 0 8px rgba(220,38,38,0.15)",
        }}
      >
        <Icon className="h-6 w-6 text-red-500" />
      </div>

      {/* Card with arrow clip-path */}
    <div
  className="relative w-[380px] overflow-hidden
    border border-red-500/90
    shadow-[0_0_14px_rgba(255,0,0,0.55),inset_0_0_18px_rgba(255,0,0,0.18)]
  "
  style={{
    backgroundImage:"url('/card1 (1).png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
   
    // clipPath,
    // paddingTop: "14px",
    // paddingBottom: "10px",
    // paddingLeft: isLeft ? "28px" : "52px",
    // paddingRight: isLeft ? "52px" : "28px",
    // backdropFilter: "blur(8px)",
    // background: `
    //   linear-gradient(
    //     115deg,
    //     rgba(255,255,255,0.18) 0%,
    //     rgba(255,255,255,0.08) 38%,
    //     transparent 39%
    //   ),
    //   linear-gradient(
    //     180deg,
    //     rgba(60,60,60,0.55),
    //     rgba(35,0,0,0.9)
    //   )
    // `,
  }}
>
  {/* left connector dot */}
  <span className="absolute left-0 top-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 shadow-[0_0_18px_#ff0000]" />

  {/* watermark */}
  <div
    className={`pointer-events-none absolute text-[96px] font-black leading-none
      text-red-500/10 select-none
      ${isLeft ? "right-6 bottom-20" : "left-52 bottom-10"}`}
  >
    {step.no}
  </div>

  <p className="text-xs ml-4 font-black uppercase tracking-[0.22em] text-red-500">
    Step {step.no}
  </p>

  <h3 className="relative z-10 mt-1 text-xl font-bold leading-snug text-white">
    {step.title}
  </h3>

  <p className="relative z-10 mt-2 text-sm leading-relaxed text-white/65">
    {step.text}
  </p>
</div>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <div className="relative w-full overflow-hidden bg-black"  style={{
        backgroundImage: "url('/bg2.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>
      
    <section
      className="relative overflow-hidden  max-w-7xl mx-auto px-6 py-20 max-h-[980px] text-white"
     
    >
      <motion.img loading="lazy"
        src='/6 (2).png'
        alt="Decorative"
        className="absolute z-4 top-[285px] h-[488px] left-[556px] pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mx-auto inline-flex rounded-full border border-red-500/30 bg-red-950/20 px-8 py-2 text-sm font-bold uppercase tracking-[0.35em] text-red-500 shadow-[0_0_18px_rgba(255,0,0,0.28)]"
          >
            How It Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6 text-4xl font-black tracking-tight md:text-5xl"
          >
            From idea to autopilot in{" "}
            <span className="text-red-500">4 steps</span>
          </motion.h2>
        </motion.div>

        <img loading="lazy"
          src="/round2.webp"
          alt="Decorative"
          className="absolute z-4 top-[58%] left-[53%] w-full -translate-x-1/2 pointer-events-none"
   
        />

        <div className="relative z-20 flex justify-center items-center h-[400px]">

          {/* Step 1 — top left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="absolute flex justify-center items-center flex-col w-[392px] left-[48px] top-[85px]"
          >
            <img loading="lazy" src="/cardimg1.webp" alt="Decorative" className="absolute z-4 w-full pointer-events-none" />
            <div className='w-[80%] flex flex-col'>
              <p className="text-sm mt-[47px] font-black uppercase z-10 relative tracking-[0.22em] text-red-500">
                Step {steps[0].no}
              </p>
              <h3 className="relative z-10 mt-1 w-[80%] text-xl font-bold leading-snug text-white">
                {steps[0].title}
              </h3>
              <p className="relative z-10 mt-2 w-[85%] text-sm leading-relaxed text-white/65">
                {steps[0].text}
              </p>
            </div>
          </motion.div>

          {/* Step 3 — bottom left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="absolute flex justify-center items-center flex-col w-[392px] left-[46px] top-[294px]"
          >
            <img loading="lazy" src="/cardimg3.webp" alt="Decorative" className="absolute z-4 w-full pointer-events-none" />
            <p className="text-sm w-[75%] mt-[60px] font-black uppercase z-10 relative tracking-[0.22em] text-red-500">
              Step {steps[2].no}
            </p>
            <h3 className="relative w-[75%] z-10 text-xl font-bold leading-snug text-white">
              {steps[2].title}
            </h3>
            <p className="relative w-[77%] z-10 mt-2 text-sm leading-relaxed text-white/65">
              {steps[2].text}
            </p>
          </motion.div>

          {/* Step 2 — right middle */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="absolute w-[392px] flex flex-col justify-center items-center right-[58px] top-[190px]"
          >
            <img loading="lazy" src="/cardimg2.webp" alt="Decorative" className="absolute z-4 w-full pointer-events-none" />
            <div className='z-15 w-[80%] relative'>
              <p className="text-xs z-10 mt-[30px] w-[90%] ml-4 font-black uppercase tracking-[0.22em] text-red-500">
                Step {steps[1].no}
              </p>
              <h3 className="relative z-10 mt-1 text-xl w-[80%] font-bold leading-snug text-white">
                {steps[1].title}
              </h3>
              <p className="relative z-10 mt-2 w-[80%] text-sm leading-relaxed text-white/65">
                {steps[1].text}
              </p>
            </div>
          </motion.div>

          {/* Step 4 — bottom right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="absolute w-[392px] flex flex-col items-center justify-center right-[62px] top-[418px]"
          >
            <img loading="lazy" src="/cardimg4.webp" alt="Decorative" className="absolute z-4 w-full pointer-events-none" />
            <p className="text-xs z-10 w-[80%] ml-4 font-black uppercase tracking-[0.22em] text-red-500">
              Step {steps[3].no}
            </p>
            <h3 className="relative z-10 mt-1 w-[80%] text-xl font-bold leading-snug text-white">
              {steps[3].title}
            </h3>
            <p className="relative z-10 mt-2 w-[80%] text-sm leading-relaxed text-white/65">
              {steps[3].text}
            </p>
          </motion.div>

        </div>

        {/* Timeline */}
        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-red-600 shadow-[0_0_16px_red,0_0_48px_rgba(255,0,0,0.75)]" />
        </div>

        {/* Pills */}
        <div className="mx-auto relative z-10 mb-24 mt-[13rem] flex max-w-7xl flex-wrap justify-center gap-3">
          {pills.map((pill, i) => (
            <motion.div
              key={pill}
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.055 }}
              whileHover={{ scale: 1.06, transition: { duration: 0.15 } }}
              className="flex items-center gap-2 rounded-full border border-red-500/40 bg-black/50 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_14px_rgba(255,0,0,0.15)]"
            >
              {i % 3 === 0 ? (
                <Phone className="h-3.5 w-3.5 text-red-500" />
              ) : i % 3 === 1 ? (
                <CheckSquare className="h-3.5 w-3.5 text-red-500" />
              ) : (
                <Zap className="h-3.5 w-3.5 text-red-500" />
              )}
              {pill}
            </motion.div>
          ))}
        </div>
      </div>
    </section></div>
  );
}
