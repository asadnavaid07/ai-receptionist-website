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
    icon: '/productionsection/icon1.webp',
    title: "1. Build Your Agent",
    desc: "Select from industry-specific templates and customize your agent's personality and responses.",
    tags: ["Industry Templates", "Custom Prompt", "Voice Selection"],
    position: "top-left",
     bgimage:'/productionsection/tl.webp',
  },
  {
    badge: "INSTANT",
    icon: '/productionsection/icon2.webp',
    title: "2. Test Conversations",
    desc: "Simulate real calls using our AI testing suite. Validate 30+ edge cases and scenarios.",
    tags: ["Live Preview", "Edge Case Testing", "Voice Samples"],
    position: "top-right",
    bgimage:'/productionsection/tr.webp',
  },
  {
    badge: "1 CLICK",
    icon: '/productionsection/icon3.webp',
    title: "3. Deploy Everywhere",
    desc: "One click to go live on phones, web, SMS, and more. Instant global availability.",
    tags: ["Phone Calls", "Web Widget", "SMS & API"],
    position: "bottom-left",
    bgimage:'/productionsection/bl.webp',
  },
  {
    badge: "UNLIMITED",
    bgimage:'/productionsection/br.webp',
    icon: '/productionsection/icon4.webp',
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
  //   backgroundImage: "url('/bg3.webp')",
  // }}
>
    <div className="max-w-6xl h-[950px]  relative  md:grid-cols-2 ">
 <img loading="lazy"
    src="/productionsection/asc.webp"
    alt="Background"
    className="absolute left-[635px] top-[500px] w-[60%] h-auto object-contain -translate-x-1/2 -translate-y-1/2"
  />
  <div
        
        className={`absolute left-[79px] overflow-hidden bg-contain  w-[500px] h-[450px] bg-no-repeat `}
        
      > 
      <img loading="lazy" src={steps[0].bgimage} alt={`${steps[0].title} Background`} className="absolute inset-0 w-full h-full object-fill pointer-events-none" />
        {/* Icon + Badge */}
        <div className="flex mt-10 ml-28 w-[50%] justify-end items-center">
          <div className="relative w-28 h-28 flex items-center justify-center mb-5">
            <img loading="lazy"
              src="/productionsection/iconring.webp"
              alt="Icon Ring"
              className="w-28 absolute h-28"
            />
            <img loading="lazy" src={steps[0].icon} alt={`${steps[0].title} Icon`} className="w-16 h-16 relative" />
          </div>

         <div
  className="
    inline-block ml-auto mb-5
    px-5 py-2 relative z-10
    text-white text-sm font-semibold
    rounded-[43.5px]
    border-2 border-[#430606]
    bg-[#090101]
    shadow-[inset_0_10px_64.7px_6px_#340002,0_0_25.8px_rgba(255,0,0,0.23)]
  "
>
  {steps[0].badge}
</div>
        </div>

        {/* Title */}
        <h3 className="text-2xl relative z-10 ml-16 w-[50%] font-bold text-white mb-3">
          {steps[0].title}
        </h3>

        {/* Description */}
        <p className={`text-gray-300 w-[60%] ml-16  mb-6 leading-relaxed relative z-10`}>
          {steps[0].desc}
        </p>

        {/* Tags */}
        <div className="flex w-[70%] ml-16 flex-wrap relative z-10s gap-3">
          {steps[0].tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-4 py-2 rounded-full border border-red-500/30 bg-black/30 text-[12px] text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div
        
        className={`absolute right-[-14px] overflow-hidden bg-contain  w-[500px] h-[450px] bg-no-repeat `}
        
      > 
      <img loading="lazy" src={steps[1].bgimage} alt={`${steps[1].title} Background`} className="absolute inset-0 w-full h-full object-fill pointer-events-none" />
        {/* Icon + Badge */}
        <div className="flex mt-10 ml-32  justify-end items-center">
          <div className="relative w-28 h-28 flex items-center justify-center mb-5">
            <img loading="lazy"
              src="/productionsection/iconring.webp"
              alt="Icon Ring"
              className="w-28 absolute h-28"
            />
            <img loading="lazy" src={steps[1].icon} alt={`${steps[1].title} Icon`} className="w-16 h-16 relative" />
          </div>

         <div
  className="
    inline-block ml-auto mr-24 mb-5
    px-5 py-2 relative z-10
    text-white text-sm font-semibold
    rounded-[43.5px]
    border-2 border-[#430606]
    bg-[#090101]
    shadow-[inset_0_10px_64.7px_6px_#340002,0_0_25.8px_rgba(255,0,0,0.23)]
  "
>
  {steps[1].badge}
</div>
        </div>

        {/* Title */}
        <h3 className="text-2xl relative z-10 ml-32 w-[50%] font-bold text-white mb-3">
          {steps[1].title}
        </h3>

        {/* Description */}
        <p className={`text-gray-300 ml-32  mb-6 leading-relaxed relative z-10`}>
          {steps[1].desc}
        </p>

        {/* Tags */}
        <div className="flex w-[70%] ml-32 flex-wrap relative z-10s gap-3">
          {steps[1].tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-4 py-2 rounded-full border border-red-500/30 bg-black/30 text-[12px] text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div
        
        className={`absolute right-[-14px] overflow-hidden bg-contain bottom-[-32px]  w-[528px] h-[450px] bg-no-repeat `}
        
      > 
      <img loading="lazy" src={steps[3].bgimage} alt={`${steps[3].title} Background`} className="absolute inset-0 w-full h-full object-fill pointer-events-none" />
        {/* Icon + Badge */}
        <div className="flex mt-10 ml-32  justify-betwen items-center">
          <div className="relative w-28 h-28 flex items-center justify-center mb-5">
            <img loading="lazy"
              src="/productionsection/iconring.webp"
              alt="Icon Ring"
              className="w-28 absolute h-28"
            />
            <img loading="lazy" src={steps[3].icon} alt={`${steps[3].title} Icon`} className="w-16 h-16 relative" />
          </div>

         <div
  className="
    inline-block  mb-5
    px-5 py-2 relative z-10
    text-white text-sm font-semibold
    rounded-[43.5px] ml-24
    border-2 border-[#430606]
    bg-[#090101]
    shadow-[inset_0_10px_64.7px_6px_#340002,0_0_25.8px_rgba(255,0,0,0.23)]
  "
>
  {steps[3].badge}
</div>
        </div>

        {/* Title */}
        <h3 className="text-2xl relative z-10 ml-32 w-[50%] font-bold text-white mb-3">
          {steps[3].title}
        </h3>

        {/* Description */}
        <p className={`text-gray-300  ml-32  w-[60%] mb-6 leading-relaxed relative z-10`}>
          {steps[3].desc}
        </p>

        {/* Tags */}
        <div className="flex w-[70%] ml-32 flex-wrap relative z-10s gap-3">
          {steps[3].tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-4 py-2 rounded-full border border-red-500/30 bg-black/30 text-[12px] text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
       <div
        
        className={`absolute left-[65px] bottom-[-36px] overflow-hidden bg-contain  w-[570px] h-[450px] bg-no-repeat `}
        
      > 
      <img loading="lazy" src={steps[2].bgimage} alt={`${steps[2].title} Background`} className="absolute inset-0 w-full h-full object-fill pointer-events-none" />
        {/* Icon + Badge */}
        <div className="flex mt-10 ml-28 w-[45%] justify-end items-center">
          <div className="relative w-28 h-28 flex items-center justify-center mb-5">
            <img loading="lazy"
              src="/productionsection/iconring.webp"
              alt="Icon Ring"
              className="w-28 absolute h-28"
            />
            <img loading="lazy" src={steps[2].icon} alt={`${steps[2].title} Icon`} className="w-16 h-16 relative" />
          </div>

         <div
  className="
    inline-block ml-auto mb-5
    px-5 py-2 relative z-10
    text-white text-sm font-semibold
    rounded-[43.5px]
    border-2 border-[#430606]
    bg-[#090101]
    shadow-[inset_0_10px_64.7px_6px_#340002,0_0_25.8px_rgba(255,0,0,0.23)]
  "
>
  {steps[2].badge}
</div>
        </div>

        {/* Title */}
        <h3 className="text-2xl relative z-10 ml-16 w-[80%] font-bold text-white mb-3">
          {steps[2].title}
        </h3>

        {/* Description */}
        <p className={`text-gray-300 ml-16 w-[60%]   mb-6 leading-relaxed relative z-10`}>
          {steps[2].desc}
        </p>

        {/* Tags */}
        <div className="flex w-[70%] ml-16 flex-wrap relative z-10s gap-3">
          {steps[2].tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-4 py-2 rounded-full border border-red-500/30 bg-black/30 text-[12px] text-white"
            >
              {tag}
            </span>
          ))}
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
