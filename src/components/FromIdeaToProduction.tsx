import { motion } from "framer-motion";
import {
  Bot,
  MessageSquare,
  Rocket,
  BarChart2,
  Activity,
  Zap,
  Phone,
  TrendingUp,
} from "lucide-react";

const CLIP = "polygon(12px 0%,calc(100% - 12px) 0%,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,12px 100%,0% calc(100% - 12px),0% 12px)";
const GLOW_OUTER = "drop-shadow(0 0 1.5px rgba(220,38,38,0.7)) drop-shadow(0 0 14px rgba(220,38,38,0.3))";

interface StepCard {
  badge: string;
  icon: any;
  title: string;
  desc: string;
  tags: string[];
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  bgimage?: string;
}

const steps: StepCard[] = [
  {
    badge: "1 MIN",
    icon: '/productionsection/icon1.png',
    title: "1. Build Your Agent",
    desc: "Select from industry-specific templates and customize your agent's personality and responses.",
    tags: ["Industry Templates", "Custom Prompt", "Voice Selection"],
    position: "top-left",
     bgimage:'/productionsection/tl.png',
  },
  {
    badge: "INSTANT",
    icon: '/productionsection/icon2.png',
    title: "2. Test Conversations",
    desc: "Simulate real calls using our AI testing suite. Validate 30+ edge cases and scenarios.",
    tags: ["Live Preview", "Edge Case Testing", "Voice Samples"],
    position: "top-right",
    bgimage:'/productionsection/tr.png',
  },
  {
    badge: "1 CLICK",
    icon: '/productionsection/icon3.png',
    title: "3. Deploy Everywhere",
    desc: "One click to go live on phones, web, SMS, and more. Instant global availability.",
    tags: ["Phone Calls", "Web Widget", "SMS & API"],
    position: "bottom-left",
    bgimage:'/productionsection/bl.png',
  },
  {
    badge: "UNLIMITED",
    bgimage:'/productionsection/br.png',
    icon: '/productionsection/icon4.png',
    title: "4. Scale & Monitor",
    desc: "Handle 100,000+ concurrent calls. Real-time analytics, sentiment tracking, and AI-powered insights.",
    tags: ["Live Dashboard", "Call Analytics", "Auto-Optimization"],
    position: "bottom-right",
  },
];

const stats = [
  { icon: Activity, value: "99.9%", label: "Uptime SLA" },
  { icon: Zap, value: "<1s", label: "Response Time" },
  { icon: Phone, value: "10M+", label: "Calls Handled" },
  { icon: TrendingUp, value: "12x", label: "ROI Improvement" },
];

function ChamferedCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div style={{ filter: GLOW_OUTER }}>
      <div
        style={{
          clipPath: CLIP,
          background: "linear-gradient(135deg, #1a0000 0%, #0d0000 50%, #120000 100%)",
        }}
        className={`relative overflow-hidden ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-red-950/10 pointer-events-none" />
        {children}
      </div>
    </div>
  );
}

export default function FromIdeaToProduction() {
  return (
    <section
      className="relative bg-black w-full min-h-screen overflow-hidden py-20"
      
    >
      {/* Background radial glow */}
    

      <div className="relative z-10 max-w-7xl  mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16 relative z-20"
        >
          <div className="inline-flex z-10 items-center gap-2 px-4 py-2 rounded-full border border-red-800/50 bg-red-950/30 text-red-400 text-sm font-medium mb-5">
            ⚡ Go Live in Under 10 Minutes
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            From Idea to{" "}
            <span className="text-red-500">Production</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base max-w-xl mx-auto">
            Four simple steps to deploy your AI voice agent. No coding required.
          </p>
        </motion.div>
         <div
  className="relative top-0 z-2 flex flex-col gap-20  w-full  bg-contain bg-center bg-no-repeat"
  // style={{
  //   backgroundImage: "url('/bg3.png')",
  // }}
>
    <div className="grid grid-cols-1  relative mx-auto md:grid-cols-2 gap-8">
 <img
    src="/productionsection/bg.png"
    alt="Background"
    className="absolute top-1/2 left-1/2 w-[60%] h-auto object-contain -translate-x-1/2 -translate-y-1/2"
  />
  {steps.map((step, index) => {
    const Icon = step.icon;

    const isRightCard =
      step.position === "top-right" || step.position === "bottom-right";

    return (
      <div
        key={index}
        className={`relative overflow-hidden bg-contain h-[600px] w-[80%] bg-no-repeat ${
          isRightCard ? "pl-16" : ""
        }`}
        style={{
          backgroundImage: `url(${step.bgimage})`,
        }}
      >
        {/* Icon + Badge */}
        <div className="flex mt-10 ml-28 w-[50%] justify-end items-center">
          <div className="relative w-28 h-28 flex items-center justify-center mb-5">
            <img
              src="/productionsection/iconring.png"
              alt="Icon Ring"
              className="w-28 absolute h-28"
            />
            <img src={step.icon} alt={`${step.title} Icon`} className="w-16 h-16 relative" />
          </div>

         <div
  className="
    inline-block ml-auto mb-5
    px-5 py-2
    text-white text-sm font-semibold
    rounded-[43.5px]
    border-2 border-[#430606]
    bg-[#090101]
    shadow-[inset_0_10px_64.7px_6px_#340002,0_0_25.8px_rgba(255,0,0,0.23)]
  "
>
  {step.badge}
</div>
        </div>

        {/* Title */}
        <h3 className="text-2xl ml-16 w-[50%] font-bold text-white mb-3">
          {step.title}
        </h3>

        {/* Description */}
        <p className={`text-gray-300 ml-16 ${isRightCard ? "w-[70%]" : "w-[50%]"} mb-6 leading-relaxed`}>
          {step.desc}
        </p>

        {/* Tags */}
        <div className="flex w-[70%] ml-16 flex-wrap gap-3">
          {step.tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-4 py-2 rounded-full border border-red-500/30 bg-black/30 text-sm text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  })}
</div>
</div>
        {/* 2×2 Grid with center logo */}
     

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 max-w-4xl mx-auto rounded-2xl"
          style={{
            background: "linear-gradient(135deg, #1a0000 0%, #0a0000 50%, #150000 100%)",
            border: "1px solid rgba(220,38,38,0.5)",
            boxShadow: "0 0 40px rgba(220,38,38,0.3), 0 0 80px rgba(180,0,0,0.15), inset 0 0 30px rgba(180,0,0,0.08)",
          }}
        >
          <div className="flex items-center">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex-1 flex items-center">
                  {/* Stat item */}
                  <div className="flex-1 flex flex-col items-center justify-center gap-2 py-6 px-4">
                    {/* Icon circle */}
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{
                        background: "rgba(140,0,0,0.3)",
                        border: "1.5px solid rgba(220,38,38,0.6)",
                        boxShadow: "0 0 16px rgba(220,38,38,0.4), inset 0 0 10px rgba(180,0,0,0.2)",
                      }}
                    >
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                    {/* Value in red */}
                    <p className="text-red-500 font-black text-4xl leading-none">{stat.value}</p>
                    {/* Label */}
                    <p className="text-gray-400 text-md">{stat.label}</p>
                  </div>
                  {/* Red dot divider */}
                  {i < stats.length - 1 && (
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "rgba(220,38,38,0.7)", boxShadow: "0 0 6px rgba(220,38,38,0.8)" }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
