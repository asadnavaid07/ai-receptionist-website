import { motion } from "framer-motion";
import {
  AlertTriangle,
  TrendingUp,
  Bell,
  Calendar,
  Headphones,
  XCircle,
  Mic,
  Shield,
  Zap,
  BarChart2,
} from "lucide-react";

const leftCards = [
  {
    icon: AlertTriangle,
    title: "Detect cancellation intent",
    action: "Create a support ticket + notify a manager",
  },
  {
    icon: TrendingUp,
    title: "Identify high-value leads",
    action: "Alert sales instantly",
  },
  {
    icon: Bell,
    title: "Detect urgency or frustration",
    action: "Escalate the call immediately",
  },
];

const rightCards = [
  {
    icon: Calendar,
    title: "Confirm booking intent",
    action: "Schedule an appointment automatically",
  },
  {
    icon: Headphones,
    title: "Missed human pickup",
    action: "AI takes over seamlessly, human can join anytime",
  },
  {
    icon: XCircle,
    title: "Issue reported",
    action: "Log details + send follow-up via email/SMS",
  },
];

const bottomStats = [
  { icon: Shield, label: "Real-time understanding" },
  { icon: Zap, label: "Instant execution" },
  { icon: BarChart2, label: "Business outcomes" },
  { icon: Shield, label: "Secure & reliable" },
];

function FeatureCard({
  icon: Icon,
  title,
  action,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  action: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex items-start gap-3 rounded-xl w-[75%] px-4 py-3"
      style={{
        background: "rgba(10,0,0,0.82)",
        border: "1px solid rgba(255,255,255,0.10)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
      }}
    >
      <div
        className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
        style={{
          background: "rgba(180,0,0,0.18)",
          border: "1.5px solid rgba(220,38,38,0.55)",
        }}
      >
        <Icon className="w-10 h-10 text-red-500" />
      </div>
      <div>
        <p className="text-white font-semibold text-md leading-snug">{title}</p>
        <p className="text-red-400 text-sm mt-0.5 flex items-start gap-1">
          <span className="mt-0.5">→</span>
          <span>{action}</span>
        </p>
      </div>
    </motion.div>
  );
}

export default function ConversationToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white py-20 px-4">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src="/fback.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55 pointer-events-none" />

      <div className="relative flex justify-center items-center flex-col z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            From Conversation to Action —{" "}
            <span className="text-red-500">Automatically</span>
          </h2>
          <p className="mt-4 text-white/65 max-w-2xl mx-auto text-base leading-relaxed">
            Callacy doesn't just talk to callers. It listens, understands intent, and triggers real
            workflows across your business in real time. The AI call agent platform that handles AI
            inbound calls and AI outbound calls with intelligent AI call handling.
          </p>
        </motion.div>
           <motion.img
              src="/featuregirl3.webp"
              alt="Callacy AI Agent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="absolute z-20 w-full object-contain top-[20%] drop-shadow-2xl"
              style={{ maxHeight: "480px" }}
            />
        {/* Three-column layout */}
        <div className="grid relative h-[400px] grid-cols-2 max-w-6xl gap-[22rem] items-center">
          {/* Left cards */}
          <div className="flex flex-col justify-end items-end gap-3">
            {leftCards.map((card, i) => (
              <FeatureCard key={card.title} {...card} delay={i * 0.1} />
            ))}
          </div>

          {/* Center — girl with red glow */}
          
            {/* Red circular glow */}
           
          

            {/* Girl image — above cards via z-index */}
          
         

          {/* Right cards */}
          <div className="flex flex-col gap-3">
            {rightCards.map((card, i) => (
              <FeatureCard key={card.title} {...card} delay={i * 0.1 + 0.15} />
            ))}
          </div>
        </div>

        {/* Bottom mic + tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {/* Left waveform */}
          <div className="flex items-end gap-[3px] h-6">
            {[3, 6, 10, 7, 4, 8, 5].map((h, i) => (
              <div
                key={i}
                className="w-1 rounded-full bg-red-500/60"
                style={{ height: `${h * 2}px` }}
              />
            ))}
          </div>

          <div
            className="flex items-center gap-3 px-6 py-3 rounded-full"
            style={{
              background: "rgba(10,0,0,0.75)",
              border: "1px solid rgba(255,255,255,0.10)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(180,0,0,0.25)",
                border: "1.5px solid rgba(220,38,38,0.6)",
              }}
            >
              <Mic className="w-4 h-4 text-red-500" />
            </div>
            <p className="text-white/80 text-sm">
              This is not a chatbot on the phone.{" "}
              <span className="font-bold text-red-400">
                Callacy is an autonomous voice workflow engine.
              </span>
            </p>
          </div>

          {/* Right waveform */}
          <div className="flex items-end gap-[3px] h-6">
            {[5, 8, 4, 10, 6, 7, 3].map((h, i) => (
              <div
                key={i}
                className="w-1 rounded-full bg-red-500/60"
                style={{ height: `${h * 2}px` }}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-6"
        >
          {bottomStats.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white/55 text-sm">
              <Icon className="w-4 h-4 text-red-500/70" />
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
