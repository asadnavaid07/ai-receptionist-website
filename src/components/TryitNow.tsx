import { useState, type ReactNode } from "react";
import { ChevronRight, Clock, Zap, User, AudioLines, Brain, Shield } from "lucide-react";

const AGENTS = [
  {
    id: "callacy",
    img: "/callgirl3.webp",
    label: "Callacy",
    business: "Callacy AI Platform",
    tag: "Advanced AI Receptionist",
    description:
      "Ask our own AI receptionist about the platform features, and how it works for your business.",
  },
  {
    id: "plumbing",
    img: "/wrench.webp",
    label: "Plumbing",
    business: "Mike's Plumbing",
    tag: "Home Services AI",
    description:
      "Book a job or report an emergency with a 24/7 plumbing response agent.",
  },
  {
    id: "dentist",
    img: "/teeth.webp",
    label: "Dental",
    business: "Bright Smile Dental",
    tag: "Healthcare AI Receptionist",
    description:
      "Book appointments and ask about treatments. Warm and reassuring tone for nervous patients.",
  },
  {
    id: "car",
    img: "/car.webp",
    label: "Car Sales",
    business: "Apex Motors",
    tag: "Automotive AI Agent",
    description:
      "Book test drives, handle service bookings, trade-in enquiries, and finance questions.",
  },
];

const STATS = [
  { value: "2.4M+", label: "Calls Handled", color: "text-white" },
  { value: "98.7%", label: "Satisfaction Rate", color: "text-red-400" },
  { value: "150+", label: "Industries Served", color: "text-orange-400" },
  { value: "< 5s", label: "Avg. Response Time", color: "text-white" },
];

interface TryItNowProps {
  selectedAgentId?: string;
  onSelectAgent?: (id: string) => void;
  onCustomAI?: () => void;
  rightColumn?: ReactNode;
  description?: string;
}

export default function TryItNow({
  selectedAgentId,
  onSelectAgent,
  onCustomAI,
  rightColumn,
  description,
}: TryItNowProps) {
  const [internalSelected, setInternalSelected] = useState(AGENTS[0].id);

  const activeId = selectedAgentId ?? internalSelected;
  const activeAgent = AGENTS.find((a) => a.id === activeId) ?? AGENTS[0];

  const handleSelect = (id: string) => {
    setInternalSelected(id);
    onSelectAgent?.(id);
  };

  return (
   <div className="bg-[url('/New/section2bg.webp')] pb-6 pt-6 mx-auto  bg-cover bg-center bg-no-repeat">

   <div className="grid grid-cols-1 max-w-7xl mx-auto md:grid-cols-2">

   
    <div
      className="flex flex-col gap-2 rounded-2xl mt-3 w-[92%] p-3  h-full"
     
    >
      {/* Live badge */}
      <div className="flex items-center gap-1">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
        </span>
        <span className="text-sm text-white/70">
          Live Demo —{" "}
          <span className="text-red-400 font-medium">Real AI Voice</span>
        </span>
      </div>

      {/* Heading */}
      <div>
        <h2 className="text-4xl 2xl:text-6xl font-black text-white leading-tight tracking-tight">
          Try It Right{" "}
          <span className="bg-gradient-to-r from-red-400 via-rose-400 to-pink-400 bg-clip-text text-transparent">
            Now
          </span>
        </h2>
        <p className="text-white/50 mt-2 text-[16px] leading-relaxed">
          Pick an industry, tap the mic, and have a real conversation.
        </p>
        {description && (
          <p className="text-white/60 text-[15px] leading-relaxed mt-1">
            {description}
          </p>
        )}
      </div>

      {/* Agent selector cards */}
      <div className="grid grid-cols-4 gap-2">
        {AGENTS.map((agent) => {
          const isActive = agent.id === activeId;
          return (
          <button
  key={agent.id}
  onClick={() => handleSelect(agent.id)}
  className={`flex flex-col items-center h-[80px] gap-2  justify-center rounded-[11.26px] border-[2px] transition-all duration-200
    bg-gradient-to-b from-[#0C0606]/49 to-[#560000]/49
    border-white/20
    ${
      isActive
        ? "shadow-[0_0_18px_rgba(255,0,0,0.35)]"
        : "hover:shadow-[0_0_12px_rgba(255,0,0,0.25)]"
    }
  `}
>
  <div className="w-[20%]  flex items-center justify-center">
    <img loading="lazy"
      src={agent.img}
      alt={agent.label}
      className="w-full h-full object-contain"
    />
  </div>

  <span
    className={`text-[15px] ${
      isActive ? "text-white" : "text-white/60"
    }`}
  >
    {agent.label}
  </span>
</button>
          );
        })}
      </div>

      {/* Custom AI row */}
     <button
  onClick={onCustomAI}
  className="
    flex items-center justify-center w-full
    rounded-[11.26px]
    border-[2px] border-white/30
    px-4 py-1
    
    shadow-[0_0_10.4px_rgba(98,0,0,1)]
    transition-all duration-200
    hover:shadow-[0_0_14px_rgba(98,0,0,1)]
    group
  "
>
     <div className='flex items-center gap-3 ml-auto'>
 <img loading="lazy" src='/New/sound.webp' className="w-12 h-12 rotate-180" />
  <span className="text-white text-[20px] mx-auto tracking-wider ">
    {" Get your custom AI"}
  </span><img loading="lazy" src='/New/sound.webp' className="w-12 h-12" />
</div>
  <ChevronRight className="w-8 h-8 ml-auto text-white/80 group-hover:text-white transition-colors" />
</button>

      {/* Active agent info card */}
      <div className="rounded-xl border justify-center border-white/10 bg-white/5 p-4 flex items-center gap-4">
        <div
          className="w-36 h-36 rounded-xl flex items-center justify-center flex-shrink-0"
      
        >
          <img loading="lazy"
            src="/New/call2.webp"
            alt="Callacy"
            className="w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-white font-bold text-[22px] leading-snug">
            {activeAgent.business}
          </h3>
          <p className="text-red-400 text-[15px] font-bold mt-0.5">
            {activeAgent.tag}
          </p>
          <p className="text-white/50 text-[14px] mt-2 leading-relaxed line-clamp-2">
            {activeAgent.description}
          </p>
          <div className="mt-3 flex flex-wrap justify-center md:justify-start">
  <div className="inline-flex flex-wrap md:flex-nowrap items-center rounded-[6px] justify-between border border-white/10 bg-[#1F1919]/10 overflow-hidden backdrop-blur-sm">
    
   <div className="flex ml-2 items-center gap-3">
  <Clock className="w-4 h-4 text-red-500" />


  <span className="text-white text-[11px]">
    24/7 Available
  </span>
  <div className="w-[2px] h-[24px] bg-[linear-gradient(to_bottom,#181213,#808080,#181213)]" />
</div>
<div className="flex items-center ml-2 gap-3">
  <Zap className="w-4 h-4 text-[#FF0000]" />


  <span className="text-white text-[11px]   ">
    Instant Answers
  </span>
  <div className="w-[2px] h-[24px] bg-[linear-gradient(to_bottom,#181213,#808080,#181213)]" />
</div>
<div className="flex ml-2 items-center gap-3">
  <User className="w-4 h-4 text-[#FF0000]" />


  <span className="text-white text-[11px]   ">
  Smart & Humanlike
  </span>
 
</div>

   

  </div>
</div>
        </div>
      </div>

      {/* Stats row */}
   <div className="rounded-[19px] border-[2px] border-white/10 overflow-hidden">
  <div className="grid grid-cols-4">
    {STATS.map((stat, i) => (
      <div key={i} className="relative text-center py-4">
        {i !== STATS.length - 1 && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[70%] w-[1px] bg-[linear-gradient(to_bottom,#181213,#808080,#181213)]" />
        )}

        <p className={`text-[24px] font-bold  text-[#F70426]`}>
          {stat.value}
        </p>

        <p className="text-white text-[12px] leading-tight mt-0.5">
          {stat.label}
        </p>
      </div>
    ))}
  </div>
</div>
    </div>
    <div className="w-full relative flex-col flex justify-center items-center">
     
          
            <div className="flex relative justify-center 2xl:ml-40 mb-20 items-center">
              <img loading="lazy" src='/New/rings.webp' srcSet='/New/rings.webp 1x, /New/rings-2x.webp 2x' width="350" height="350" className="w-[350px] h-[350px] 2xl:w-[400px] 2xl:h-[400px] 2xl:left-[10%] " />
              <img loading="lazy" src='/New/diamonds.webp' className="w-[180px] h-[180px] 2xl:w-[200px] 2xl:h-[200px] absolute animate-pulse" />
              <img loading="lazy" src='/New/mike.webp' className="w-16 absolute " />
            </div>
            <div className="text-white xl:ml-40 absolute top-[70%] b-20 text-center w-[60%]">
              <h2 className='text-[22px] text-center'>Tap to start</h2>
              <p>Click to start a voice conversation with our AI Assistant</p>
            </div>
          <div className="rounded-[19px] w-full absolute border border-white/15 bg-gradient-to-b 2xl:left-[10%] top-[85%] overflow-hidden shadow-[0_0_30px_rgba(255,0,0,0.08)]">
  <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-4 py-4">
    
    {/* Item 1 */}
    <div className="relative flex items-center gap-1 px-1 ">
     
        <img loading="lazy" src='/New/ticl.webp' className="w-11 h-11 text-red-500" />
      

      <div>
        <h3 className="text-white text-[12px] font-semibold">
          Secure & Private
        </h3>
        <p className="text-white/75 text-[10px] leading-relaxed mt-2">
          Your data is encrypted and always protected.
        </p>
      </div>

      {/* Red divider */}
      <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-[70%] w-[1px] bg-red-700" />
    </div>

    {/* Item 2 */}
    <div className="relative flex items-center gap-1 px-1 ">
     <img loading="lazy" src='/New/brain.webp' className="w-11 h-11 text-red-500" />

      <div>
        <h3 className="text-white text-[12px] font-semibold">
          Powered by Advanced AI
        </h3>
        <p className="text-white/75  text-[10px] leading-relaxed mt-2">
          Human-like conversations that get smarter over time.
        </p>
      </div>

      {/* Red divider */}
      <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-[70%] w-[1px] bg-red-700" />
    </div>

    {/* Item 3 */}
    <div className="flex items-center gap-1 px-1 ">
      
        <img loading="lazy" src='/New/music.webp' className="w-11 h-11 text-red-500" />
     

      <div>
        <h3 className="text-white text-[12px] font-semibold">
          Real-Time Voice
        </h3>
        <p className="text-white/75  text-[10px] leading-relaxed mt-2">
          Natural, smooth, and real conversations.
        </p>
      </div>
    </div>

  </div>
</div>
       
    </div>
     </div></div>
  );
}
