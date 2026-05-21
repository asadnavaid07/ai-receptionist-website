import React from 'react'
import {
  AlertTriangle,
  TrendingUp,
  Bell,
  CalendarDays,
  Headphones,
  BadgeX,
} from "lucide-react";
import {
  ShieldCheck,
  Zap,
  Target,
  Lock,
} from "lucide-react";
const iconMap = {
  AlertTriangle,
  TrendingUp,
  Bell,
  CalendarDays,
  Headphones,
  BadgeX,
};

const ConversationAction = () => {
  const intentCards: { icon: keyof typeof iconMap; title: string; description: string; }[] = [
  {
    icon: "AlertTriangle",
    title: "Detect cancellation intent",
    description: "Create a support ticket + notify a manager.", 
  },
  {
    icon: "TrendingUp",
    title: "Identify high-value leads",
    description: "Alert sales instantly.",
  },
  {
    icon: "Bell",
    title: "Detect urgency or frustration",
    description: "Escalate the call immediately.",
  },
  {
    icon: "CalendarDays",
    title: "Confirm booking intent",
    description: "Schedule an appointment automatically.",
  },
  {
    icon: "Headphones",
    title: "Missed human pickup",
    description: "AI takes over seamlessly human can join anytime.",
  },
  {
    icon: "BadgeX",
    title: "Issue reported",
    description: "Log details + send follow-up via email/SMS.",
  },
];
const features = [
  {
    icon: '/New/trust.webp',
    title: "Real-time",
    subtitle: "understanding",
  },
  {
    icon: '/New/instant2.webp',
    title: "Instant",
    subtitle: "execution",
  },
  {
    icon: '/New/board.webp',
    title: "Business",
    subtitle: "outcomes",
  },
  {
    icon: '/New/lock.webp',
    title: "Secure &",
    subtitle: "reliable",
  },
];
  return (
   <div className="bg-[url('/New/section3.webp')] mx-auto  flex flex-col justify-center items-center bg-cover text-white bg-center bg-no-repeat">
    <h2 className='text-[42px] font-bold '>From Conversation to Action — <span className='text-red-600'>Automatically</span></h2>
    <p className='text-[20px] w-[70%] text-center'>Callacy actually does something about what it hears. Every call gets understood in context, and the right action fires the moment it's needed. No human chasing required.</p>
<div className=' max-w-[1200px] relative flex flex-col justify-center items-center h-[905px]'>
 <img loading="lazy" src='/New/callgirl2.webp ' alt='girl' className='w-full bottom-[264px] max-w-[500px] absolute h-auto object-contain'/>
  <div className="grid grid-cols-2 pt-[66px] gap-x-[30rem] gap-y-6  p-4">
  {intentCards.map((item, index) => {
    const Icon = iconMap[item.icon];

    return (
      <div
        key={index}
        className="
          flex items-center gap-4 rounded-[20px]
          border border-[#760D0C]
          px-8 py-7
          max-w-[520px]
          shadow-[0_0_20px_1px_#600B0B,inset_0_0_16px_8px_rgba(181,0,0,0.18)] bg-[#140000]/90 
        "
      >
        <div
          className="
            flex h-[56px] w-[56px] shrink-0 items-center justify-center
            rounded-full border border-[#ff120f] text-[#ff120f]
          "
        >
          <Icon className="h-10 w-10" strokeWidth={2.2} />
        </div>

        <div>
          <h3 className="text-[16px] font-semibold leading-tight text-white">
            {item.title}
          </h3>
          <div className="flex items-start justify-center">
<span className="mr-2 text-[#ff120f]">→</span>
          <p className="mt-2 text-[13px] leading-5 text-[#d7d7d7]">
            
            {item.description}
          </p>
        </div></div>
      </div>
    );
  })}
</div>
<div
  className="
    w-[70%]  mt-[50px]
    rounded-[26px]
    border-2 border-[#760D0C]
    bg-[#140000]/90 flex items-center justify-center gap-6 py-2
    shadow-[0_0_35.5px_2px_#600B0B,inset_0_0_28.7px_20px_rgba(181,0,0,0.23)]
  "
>
  <img loading="lazy" src='/New/shortwaves.webp' alt="" width="224" height="124" className='w-28 '/>
   <img loading="lazy" src='/New/mike2.webp' alt="" className='w-16 '/>
   <div>
    <h3 className='text-[16px] text-center'>This is not a chatbot on the phone.</h3>
    <p className='text-[20px] text-center'>Callacy is an  <span className='text-red-600'>autonomous voice workflow engine.</span></p>
   </div>
   <img loading="lazy" src='/New/shortwaves.webp' alt="" width="224" height="124" className='w-28 rotate-180 '/>
</div>
  <div
      className="
        relative flex items-center justify-between
        rounded-xl 
        w-[70%] mt-[10px]
        px-10 py-5
       
      "
    >
      {features.map((item, index) => {
        const Icon = item.icon;

        return (
          <div key={index} className="relative flex flex-1 items-center justify-center">
            <div className="flex items-center gap-3">
              {/* <Icon className="h-7 w-7 text-red-500" strokeWidth={2.2} /> */}
              <img loading="lazy" src={Icon} alt={item.title} className="h-12 w-12" />

              <div>
                <h3 className="text-sm font-semibold leading-tight text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300">
                  {item.subtitle}
                </p>
              </div>
            </div>

            {index !== features.length - 1 && (
              <div className="absolute right-0 top-1/2 h-12 w-px -translate-y-1/2">
                {/* Main vertical line */}
                <div className="absolute inset-0 bg-red-900/80" />

                {/* Glow */}
                <div className="absolute inset-0 shadow-[0_0_10px_2px_rgba(255,0,0,0.6)]" />

                {/* Center highlight */}
                <div className="absolute top-1/2 left-1/2 h-6 w-[2px] -translate-x-1/2 -translate-y-1/2 bg-red-500 blur-[1px]" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
  
</div>
  )
}

export default ConversationAction
