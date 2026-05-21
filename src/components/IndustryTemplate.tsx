import { CalendarDays, Zap } from 'lucide-react'
import React from 'react'
import { motion } from "framer-motion";
import {
  Calendar,
 
  MessageSquare,
  ShieldCheck,
  Phone,
  Target,
  Check,
  ArrowRight,
  ArrowDown,
  Globe,
  Database,
  PhoneOff,
  RefreshCw,
  Mic,
  Clock,
  Code2,
  Shield,
} from "lucide-react";
const flowSteps = [
  { icon: '/industryicon/7.webp', label: "Message",      dot: "bg-red-500" },
  { icon: '/industryicon/1.webp',           label: "Listen",       dot: "bg-orange-400" },
  { icon: '/industryicon/2.webp',         label: "Decision",     dot: "bg-yellow-400" },
  { icon: '/industryicon/3.webp',         label: "API Call",     dot: "bg-green-500" },
  { icon: '/industryicon/4.webp',     label: "Transfer",     dot: "bg-blue-400" },
  { icon: '/industryicon/5.webp',      label: "Collect Data", dot: "bg-purple-500" },
  { icon: '/industryicon/6.webp',      label: "End Call",     dot: "bg-red-400" },
];

function FlowBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-[20px] w-[1140px] mx-auto rounded-2xl border border-[#c51b1b]
    bg-[#050100]
    px-8 py-7
    shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.55)]"
     
    >
      {/* Row 1: icon + label + arrows */}
      <div className="flex items-center justify-between">
        {flowSteps.map(({ icon: Icon, label }, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex items-center gap-2 flex-shrink-0">
              <img loading="lazy" src={Icon} alt={label} className="w-12 h-12" />
              <span className="text-white text-[12px] font-medium whitespace-nowrap">{label}</span>
            </div>
            {i < flowSteps.length - 1 && (
              <div className="flex-1 flex items-center justify-center gap-0.5 px-1">
                <div className="w-1 h-1 rounded-full bg-red-700/70" />
                <div className="w-1 h-1 rounded-full bg-red-700/70" />
                <div className="w-1 h-1 rounded-full bg-red-700/70" />
                <ArrowRight className="w-3 h-3 text-red-600" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Row 2: dots aligned under each step */}
      <div className="flex items-center justify-between mt-2">
        {flowSteps.map(({ dot }, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="w-9 flex justify-center flex-shrink-0">
              <div className={`w-2 h-2 rounded-full ${dot}`} style={{ boxShadow: "0 0 6px rgba(255,255,255,0.3)" }} />
            </div>
            {i < flowSteps.length - 1 && <div className="flex-1" />}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

const IndustryTemplate = () => {
  return (
   <div
  className="w-full min-h-screen bg-cover bg-center pb-10   mx-auto bg-no-repeat"
  style={{ backgroundImage: "url('/New/industrybg.webp')" }
  }
>
  <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-5 py-1.5 mb-5 border border-red-700/40 bg-red-950/30"
            style={{ boxShadow: "0 0 16px rgba(220,38,38,0.2)" }}
          >
            <Zap className="w-3.5 h-3.5 text-red-500" />
            <span className="text-red-400 text-xs font-bold uppercase tracking-widest">
              Industry-Ready Templates
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Build Humanized{" "}
            <span className="text-white">AI Contact Flows</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
            Choose from pre-built industry templates and deploy intelligent agents in minutes.{" "}
            <span className="text-red-400 font-medium">No coding required.</span>
          </p>
        </motion.div>

        <div className='w-[1140px] mx-auto flex justify-center items-center'>
          {/* left column */}
       
          <div className='flex flex-col gap-[76px]'>
            <div className='flex'>

            
         <div
  className="
    relative h-[170px] w-[290px]
    rounded-[14px]
    border border-[#c51b1b]
    bg-[#050100]
    px-8 py-7
    shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.55)]
  "
>
   <div className="flex items-start gap-5">
    <img loading="lazy" src="/New/appointment.webp" alt="" className="h-16 w-16" />

    <div>
      <h3 className="text-[18px] font-bold leading-[18px] text-white">
        Appointment Booking
      </h3>

      <p className="mt-4 text-[14px] leading-[19px] text-[#cfcfcf]">
        Smart scheduling with  calendar sync
      </p>
    </div>
  </div>

  <div
    className="
      absolute bottom-3 left-3
       rounded-tl-[8px]
    rounded-tr-[25px]
    rounded-br-[8px]
    rounded-bl-[25px]
      border border-[#6b0000]
      bg-[#160000]
      px-2.5 py-1
      text-[11px] text-red-500
    "
  >
    01
  </div>

  {/* <div className="absolute right-[-5px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_#ff0000]" /> */}
</div>
{/* <img loading="lazy" src='/New/Unionlt.webp' alt="" className='w-28 absolute left-[511px] h-auto object-contain my-10 '/> */}
</div>
  <div className='flex'>

            
         <div
  className="
    relative h-[170px] w-[290px]
     rounded-tl-[8px]
    rounded-tr-[25px]
    rounded-br-[8px]
    rounded-bl-[25px]
    border border-[#c51b1b]
    bg-[#050100]
    px-8 py-7
    shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.55)]
  "
>
  <div className="flex items-start gap-5">
    <img loading="lazy" src="/New/lead.webp" alt="" className="h-16 w-16" />

    <div>
      <h3 className="text-[18px] font-bold leading-[18px] text-white">
        Lead 
Qualification

      </h3>

      <p className="mt-4 text-[14px] leading-[19px] text-[#cfcfcf]">
        Score and route
prospects instantly
      </p>
    </div>

  </div>

  <div
    className="
      absolute bottom-3 left-3
      rounded-tl-[8px]
    rounded-tr-[25px]
    rounded-br-[8px]
    rounded-bl-[25px]
      border border-[#6b0000]
      bg-[#160000]
      px-2.5 py-1
      text-[11px] text-red-500
    "
  >
    02
  </div>

  {/* <div className="absolute right-[-5px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_#ff0000]" /> */}
</div>
{/* <img loading="lazy" src='/New/Union.webp' alt="" className='w-28 absolute left-[511px] h-auto object-contain my-10 '/> */}
</div>
          </div>
          
  <div className='flex flex-col gap-[76px]'>


            <div className='flex flex-col gap-[76px]'>

            
       
  
   


<img loading="lazy" src='/New/Unionlt.webp' alt="" className='w-28 h-auto object-contain my-10 '/>

<img loading="lazy" src='/New/Union (1).png' alt="" className='w-28 h-auto object-contain my-10 '/>
</div>
 
          </div>

          <div
  className="
    w-[470px] h-[450px]
    rounded-[20px]
    border-[0.3px]
    
    border-red-600/40
     flex-col
    shadow-[0_0_12px_3px_rgba(255,0,0,0.06),inset_0_0_40px_2px_#9A0000]
    flex items-center justify-start p-6 text-white
  "
> <div
  className="
    w-fit
    rounded-[10.35px]
    border-[1.09px] border-[#771A1A]
    bg-black
    px-5 py-1
    text-[10px] uppercase tracking-wide mb-4 text-red-500
  "
  style={{
    boxShadow:
      "inset 0 0 18.66px 15.73px #4C0101, 0 0 20.94px 0.54px rgba(112,0,0,0.64)",
  }}
>
  AI AGENT TEMPLATE
</div>
  <div
    className="
      w-[90%] h-[58px]
      rounded-[16px]
      bg-[#0F0808]
      relative
      overflow-hidden
      border-[1.5px]
      flex items-center justify-between px-3
    "
    style={{
  borderColor: "transparent",
background:
  "linear-gradient(#070202, #070202) padding-box, linear-gradient(180deg, #870000 0%, #6E2E2E 100%) border-box",
boxShadow:
  "inset 0 0 116.8px 9px rgba(129,0,0,0.45), 0 0 25.3px -2px #570000",
    }}
  >
     <img loading="lazy" src='/New/phone3.webp' alt="" className='w-9 h-auto object-contain  '/>
     <p>Incoming Call</p>
     <button
  className="
    rounded-[17px]
    border border-transparent
    bg-[#1F0707]
    px-4 py-2
    text-[11px] text-red-500
    relative overflow-hidden
  "
  style={{
    background:
      "linear-gradient(#1F0707, #1F0707) padding-box, linear-gradient(180deg, #8B0000 0%, #2D0505 100%) border-box",
    boxShadow:
      "0 0 6.8px 1px rgba(154,0,0,0.53), inset 0 0 24px 3px rgba(156,0,0,0.51)",
  }}
>
  <span className="relative z-10">Trigger</span>
</button>
    <div className="absolute inset-0 rounded-[16px] bg-gradient-to-r from-[#2a0000]/40 via-transparent to-[#2a0000]/20" />
  </div>
  <img loading="lazy" src='/New/Union (4).png' alt="" className='w-4 h-auto object-contain  '/>
   <div
    className="
      w-[90%] h-[58px]
      rounded-[16px]
      bg-[#0F0808]
      relative
      overflow-hidden
      border-[1.5px] px-4 flex 
    "
    style={{
      borderColor: "transparent",
background:
  "linear-gradient(#070202, #070202) padding-box, linear-gradient(180deg, #870000 0%, #6E2E2E 100%) border-box",
boxShadow:
  "inset 0 0 116.8px 9px rgba(129,0,0,0.45), 0 0 25.3px -2px #570000",
    }}
  >  <img loading="lazy" src='/New/msg2.webp' alt="" className='w-9 h-auto object-contain  '/>
  <div className='ml-4'>
    <h3>AI Greeting </h3>
    <p>Natural language response</p>
  </div>
    <div className="absolute inset-0 rounded-[27px] bg-gradient-to-r from-[#2a0000]/40 via-transparent to-[#2a0000]/20" />
  </div>
  <img loading="lazy" src='/New/Union (4).png' alt="" className='w-4 h-auto object-contain  '/>
    <div
    className="
      w-[90%] h-[58px]
      rounded-[27px]
      bg-[#0F0808]
      relative
      overflow-hidden
      border-[1.5px] flex px-4
    "
    style={{
   borderColor: "transparent",
background:
  "linear-gradient(#070202, #070202) padding-box, linear-gradient(180deg, #870000 0%, #6E2E2E 100%) border-box",
boxShadow:
  "inset 0 0 116.8px 9px rgba(129,0,0,0.45), 0 0 25.3px -2px #570000",
    }}
  ><img loading="lazy" src='/New/brd3.webp' alt="" className='w-9 h-auto object-contain  '/>
  <div className='ml-4'>

    <h3>Intent Detection</h3>
    <p>Route by customer intent</p>
  </div>
    <div className="absolute inset-0 rounded-[27px] bg-gradient-to-r from-[#2a0000]/40 via-transparent to-[#2a0000]/20" />

  </div>
  <img loading="lazy" src='/New/Union (5).png' alt="" className='w-[70%] h-auto object-contain  '/>
  <div className='flex  items-center gap-2 '>
 <button
  className="
    rounded-[15px]
    
    px-2 py-1
    text-white
    font-medium
    relative
    overflow-hidden flex  justify-between items-center gap-2
  "
  style={{
    background: "#7B0008",
    borderImage:
      "linear-gradient(180deg, #FFB7B7 0%, #CA0000 100%) 1",
    boxShadow:
      "inset 0 14px 43.2px 12px #AF2020, 0 0 25.3px -2px #570000",
  }}
>  <img loading="lazy" src='/New/phone3.webp' alt="" className='w-9 h-auto object-contain  '/>
  <span className="relative z-10">Book Appt</span>
    <div
  className="
    w-[18px] h-[18px]
    rounded-full
    border border-[#BD0000]
    bg-[#520000]
    flex items-center justify-center
    shadow-[0_0_4px_0_#CC0000]
  "
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="w-[14px] h-[14px]"
  >
    <path
      d="M6.5 12.5L10 16L17.5 8.5"
      stroke="#ff1a1a"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</div>
  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
</button>
<button
  className="
    w-[167px]
    h-[60px]
    rounded-[15px]
    bg-[#0F0808]
    relative
     px-4 py-6
    overflow-hidden
    border-[1.5px]
    flex items-center justify-center gap-4
  "
  style={{
   borderColor: "transparent",
background:
  "linear-gradient(#070202, #070202) padding-box, linear-gradient(180deg, #870000 0%, #6E2E2E 100%) border-box",
boxShadow:
  "inset 0 0 116.8px 9px rgba(129,0,0,0.45), 0 0 25.3px -2px #570000",
  }}
><img loading="lazy" src='/New/cld.webp' alt="" className='w-9 h-auto object-contain  '/>
  <span className="relative z-10">Transfer</span>
    <div
  className="
    w-[18px] h-[18px]
    rounded-full
    border border-[#BD0000]
    bg-[#520000]
    flex items-center justify-center
    shadow-[0_0_4px_0_#CC0000]
  "
>
<svg
  viewBox="0 0 24 24"
  fill="none"
  className="w-[14px] h-[14px]"
>
  <path
    d="M5 12H17"
    stroke="#ff1a1a"
    strokeWidth="2.4"
    strokeLinecap="round"
  />
  <path
    d="M12 7L17 12L12 17"
    stroke="#ff1a1a"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>
</div>
  <div className="absolute inset-0 rounded-[15px] bg-gradient-to-r from-[#2a0000]/40 via-transparent to-[#2a0000]/20" />
</button>
  </div>

</div>
<div className='flex flex-col gap-[76px]'>

            
       
  
   


<img loading="lazy" src='/New/Union (3).png' alt="" className='w-28 h-auto object-contain my-10 '/>

<img loading="lazy" src='/New/Union.webp' alt="" className='w-28 h-auto object-contain my-10 '/>
</div>
  <div className='flex flex-col gap-[76px]'>
            <div className='flex'>

            
         <div
  className="
    relative h-[170px] w-[290px]
    rounded-[14px]
    border border-[#c51b1b]
    bg-[#050100]
    px-8 py-7
    shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.55)]
  "
>
  <div className="flex items-start gap-5">
     <img loading="lazy" src="/New/cutomer.webp" alt="" className="h-16 w-16" />

    <div>
      <h3 className="text-[18px] font-bold leading-[18px] text-white">
      Customer
Support


      </h3>

      <p className="mt-4 text-[14px] leading-[19px] text-[#cfcfcf]">
        AI-powered issue
resolution
      </p>
    </div>
  </div>

  <div
    className="
      absolute top-3 right-3
       rounded-tl-[8px]
    rounded-tr-[25px]
    rounded-br-[8px]
    rounded-bl-[25px]
      border border-[#6b0000]
      bg-[#160000]
      px-2.5 py-1
      text-[11px] text-red-500
    "
  >
    03
  </div>

  {/* <div className="absolute right-[-5px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_#ff0000]" /> */}
</div>
{/* <img loading="lazy" src='/New/Union (3).png' alt="" className='w-28 absolute right-[511px] h-auto object-contain my-10 '/> */}
</div>
  <div className='flex'>

            
         <div
  className="
    relative h-[170px] w-[290px]
    rounded-[14px]
    border border-[#c51b1b]
    bg-[#050100]
    px-8 py-7
    shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.55)]
  "
>
  <div className="flex items-start gap-5">
    <img loading="lazy" src="/New/cutomer.webp" alt="" className="h-16 w-16" />

    <div>
      <h3 className="text-[18px] font-bold leading-[18px] text-white">
     Payment Recovery


      </h3>

      <p className="mt-4 text-[14px] leading-[19px] text-[#cfcfcf]">
       Empathetic debt collection
      </p>
    </div>
  </div>

  <div
    className="
      absolute top-3 right-3
        rounded-tl-[8px]
    rounded-tr-[25px]
    rounded-br-[8px]
    rounded-bl-[25px]
      border border-[#6b0000]
      bg-[#160000]
      px-2.5 py-1
      text-[11px] text-red-500
    "
  >
    04
  </div>

  {/* <div className="absolute right-[-5px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_#ff0000]" /> */}
</div>
{/* <img loading="lazy" src='/New/Union (1).png' alt="" className='w-28 absolute right-[511px] h-auto object-contain my-10 '/> */}
</div>
          </div>
        </div>

        <FlowBar />

         <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 rounded-xl  w-[1140px] mx-auto"
          style={{
                 background: "rgba(180,0,0,0.08)",
                 border: "1px solid rgba(220,38,38,0.2)",
               }}
        >
          {[
            { icon: Clock,     title: "Timezone Aware",       desc: "Intelligently adjusts to the user's local timezone automatically." },
            { icon: Code2,     title: "Zero-Code Required",   desc: "Build, customize and deploy without writing a single line." },
            { icon: Zap,       title: "Sub-40s Compile",      desc: "Go from idea to a running agent in under 40 seconds." },
            { icon: Shield,    title: "Enterprise Secure",    desc: "Bank-grade security and compliance for every step." },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-3 rounded-xl px-4 py-4"
              // style={{
              //   background: "rgba(180,0,0,0.08)",
              //   border: "1px solid rgba(220,38,38,0.2)",
              // }}
            >
              <div
                className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center mt-0.5"
                style={{
                  background: "rgba(180,0,0,0.25)",
                  border: "1px solid rgba(220,38,38,0.45)",
                }}
              >
                <Icon className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <p className="text-white font-bold text-base leading-tight">{title}</p>
                <p className="text-gray-500 text-sm mt-0.5 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
</div>
  )
}

export default IndustryTemplate
