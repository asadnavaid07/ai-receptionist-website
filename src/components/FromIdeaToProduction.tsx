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
  icon: React.ElementType;
  title: string;
  desc: string;
  tags: string[];
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

const steps: StepCard[] = [
  {
    badge: "1 MIN",
    icon: Bot,
    title: "1. Build Your Agent",
    desc: "Select from industry-specific templates and customize your agent's personality and responses.",
    tags: ["Industry Templates", "Custom Prompt", "Voice Selection"],
    position: "top-left",
  },
  {
    badge: "INSTANT",
    icon: MessageSquare,
    title: "2. Test Conversations",
    desc: "Simulate real calls using our AI testing suite. Validate 30+ edge cases and scenarios.",
    tags: ["Live Preview", "Edge Case Testing", "Voice Samples"],
    position: "top-right",
  },
  {
    badge: "1 CLICK",
    icon: Rocket,
    title: "3. Deploy Everywhere",
    desc: "One click to go live on phones, web, SMS, and more. Instant global availability.",
    tags: ["Phone Calls", "Web Widget", "SMS & API"],
    position: "bottom-left",
  },
  {
    badge: "UNLIMITED",
    icon: BarChart2,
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
  className="relative top-0 z-2 flex flex-col gap-20  w-full h-[900px]  bg-contain bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('/bg3.png')",
  }}
>
  <div  className="flex justify-center  items-center flex-col">
  
  <div className="flex w-[65%] mt-[36px] text-white justify-between items-start">
    <p className="text-2xl font-bold">01</p>
    <p className="text-2xl font-bold">02</p>
  </div>
  <div className="flex w-[65%] mt-[36px] text-white justify-between items-start">
    {/* Step 01 badge + icon */}
    <div className="flex justify-between w-[30%] items-center gap-2">
      <div className="flex items-center ml-10 justify-center w-20 h-20 rounded-full" style={{ background: "rgba(180,0,0,0.25)", border: "1px solid rgba(220,38,38,0.5)" }}>
        <Bot className="w-12 h-12 text-red-400" />
      </div>
      <span className="text-[14px] font-bold tracking-widest text-red-400 bg-red-950/40 border border-red-700/40 rounded-full px-2.5 py-0.5">
        1 MIN
      </span>
    </div>
    {/* Step 02 badge + icon */}
    <div className="flex justify-between w-[30%] items-center gap-2">
      <span className="text-[14px] font-bold tracking-widest text-red-400 bg-red-950/40 border border-red-700/40 rounded-full px-2.5 py-0.5">
        INSTANT
      </span>
     <div className="flex items-center mr-10 justify-center w-20 h-20 rounded-full" style={{ background: "rgba(180,0,0,0.25)", border: "1px solid rgba(220,38,38,0.5)" }}>
        <MessageSquare className="w-12 h-12 text-red-400" />
      </div>
    </div>

  </div>
  
  <div className="flex w-[65%] mt-4 text-white justify-between items-start gap-8">
    {/* Step 01 content */}
    <div className="flex flex-col gap-2 w-[45%]">
      <h2 className="text-xl font-black text-white">1. Build Your Agent</h2>
      <p className="text-gray-400 text-sm w-[80%] leading-relaxed">Select from industry-specific templates and customize your agent's personality and responses.</p>
      <div className="flex flex-wrap gap-2 mt-1 w-[90%]">
        {["Industry Templates", "Custom Prompt", "Voice Selection"].map((tag) => (
          <span key={tag} className="text-xs px-2.5 py-1 rounded-sm border border-red-800/50 bg-red-950/30 text-gray-300">{tag}</span>
        ))}
      </div>
    </div>
    {/* Step 02 content */}
    <div className="flex flex-col gap-2 w-[45%] items-center text-right">
      <h2 className="text-xl font-black text-white">2. Test Conversations</h2>
      <p className="text-gray-400 text-sm leading-relaxed w-[90%]">Simulate real calls using our AI testing suite. Validate 30+ edge cases and scenarios.</p>
      <div className="flex flex-wrap gap-2 mt-1 justify-end w-[90%]">
        {["Live Preview", "Edge Case Testing", "Voice Samples"].map((tag) => (
          <span key={tag} className="text-xs px-2.5 py-1 rounded-sm border border-red-800/50 bg-red-950/30 text-gray-300">{tag}</span>
        ))}
      </div>
    </div>
  </div>
</div>
<div className="flex justify-center mt-3 items-center flex-col">

  <div className="flex w-[65%] mt-[36px] text-white justify-between items-start">
    <p className="text-2xl font-bold">03</p>
    <p className="text-2xl font-bold">04</p>
  </div>

  <div className="flex w-[65%] mt-[36px] text-white justify-between items-start">
    {/* Step 03 badge + icon */}
    <div className="flex justify-between w-[30%] items-center gap-2">
      <div className="flex items-center ml-10 justify-center w-20 h-20 rounded-full" style={{ background: "rgba(180,0,0,0.25)", border: "1px solid rgba(220,38,38,0.5)" }}>
        <Rocket className="w-12 h-12 text-red-400" />
      </div>
      <span className="text-[14px] font-bold tracking-widest text-red-400 bg-red-950/40 border border-red-700/40 rounded-full px-2.5 py-0.5">
        1 CLICK
      </span>
    </div>
    {/* Step 04 badge + icon */}
    <div className="flex justify-between w-[30%] items-center gap-2">
      <span className="text-[14px] font-bold tracking-widest text-red-400 bg-red-950/40 border border-red-700/40 rounded-full px-2.5 py-0.5">
        UNLIMITED
      </span>
      <div className="flex items-center mr-10 justify-center w-20 h-20 rounded-full" style={{ background: "rgba(180,0,0,0.25)", border: "1px solid rgba(220,38,38,0.5)" }}>
        <BarChart2 className="w-12 h-12 text-red-400" />
      </div>
    </div>
  </div>

  <div className="flex w-[65%] mt-4 text-white justify-between items-start gap-8">
    {/* Step 03 content */}
    <div className="flex flex-col gap-2 w-[45%]">
      <h2 className="text-xl font-black text-white">3. Deploy Everywhere</h2>
      <p className="text-gray-400 text-sm w-[80%] leading-relaxed">One click to go live on phones, web, SMS, and more. Instant global availability.</p>
      <div className="flex flex-wrap gap-2 mt-1 w-[90%]">
        {["Phone Calls", "Web Widget", "SMS & API"].map((tag) => (
          <span key={tag} className="text-xs px-2.5 py-1 rounded-sm border border-red-800/50 bg-red-950/30 text-gray-300">{tag}</span>
        ))}
      </div>
    </div>
    {/* Step 04 content */}
    <div className="flex flex-col gap-2 w-[45%] items-center text-right">
      <h2 className="text-xl font-black text-white">4. Scale & Monitor</h2>
      <p className="text-gray-400 text-sm leading-relaxed w-[90%]">Handle 100,000+ concurrent calls. Real-time analytics, sentiment tracking, and AI-powered insights.</p>
      <div className="flex flex-wrap gap-2 mt-1 justify-end w-[90%]">
        {["Live Dashboard", "Call Analytics", "Auto-Optimization"].map((tag) => (
          <span key={tag} className="text-xs px-2.5 py-1 rounded-sm border border-red-800/50 bg-red-950/30 text-gray-300">{tag}</span>
        ))}
      </div>
    </div>
  </div>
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
