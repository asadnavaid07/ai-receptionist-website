import { motion } from "framer-motion";
import {
  Calendar,
  Zap,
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

const CARD_CLIP = "polygon(11% 0, 89% 0, 100% 6%, 100% 95%, 88% 100%, 11% 100%, 0 93%, 0 8%)";

const leftCards = [
  {
    num: "01",
    icon: Calendar,
    title: "Appointment Booking",
    desc: "Smart scheduling with calendar sync",
  },
  {
    num: "02",
    icon: Zap,
    title: "Lead Qualification",
    desc: "Score and route prospects instantly",
  },
];

const rightCards = [
  {
    num: "03",
    icon: MessageSquare,
    title: "Customer Support",
    desc: "AI-powered issue resolution",
  },
  {
    num: "04",
    icon: ShieldCheck,
    title: "Payment Recovery",
    desc: "Empathetic debt collection",
  },
];

const flowSteps = [
  { icon: MessageSquare, label: "Message",      dot: "bg-red-500" },
  { icon: Mic,           label: "Listen",       dot: "bg-orange-400" },
  { icon: Globe,         label: "Decision",     dot: "bg-yellow-400" },
  { icon: Phone,         label: "API Call",     dot: "bg-green-500" },
  { icon: RefreshCw,     label: "Transfer",     dot: "bg-blue-400" },
  { icon: Database,      label: "Collect Data", dot: "bg-purple-500" },
  { icon: PhoneOff,      label: "End Call",     dot: "bg-red-400" },
];

/* ── Side feature card + connector line ── */
function SideCard({
  card,
  isLeft,
  delay,
}: {
  card: (typeof leftCards)[0];
  isLeft: boolean;
  delay: number;
}) {
  const Icon = card.icon;
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`flex items-center w-full ${isLeft ? "" : "flex-row-reverse"}`}
    >
      {/* Card */}
      <div
        className="flex-shrink-0 rounded-lg w-[215px] h-[130px] flex justify-center items-center p-4 relative"
        style={{
          background: "linear-gradient(135deg, rgba(30,4,4,0.96) 0%, rgba(6,0,0,0.98) 100%)",
          
          boxShadow: "0 0 22px rgba(220,38,38,0.18), inset 0 0 16px rgba(220,38,38,0.04)",
        }}
      >
        {/* Corner number */}
        <span
          className={`absolute top-2.5 text-xs font-black text-white/12 ${
            isLeft ? "right-3" : "left-3"
          }`}
        >
          {card.num}
        </span>

        <div className="flex items-center gap-3">
          {/* Icon circle */}
          <div
            className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(180,0,0,0.22)",
              border: "1px solid rgba(220,38,38,0.55)",
              boxShadow: "0 0 12px rgba(220,38,38,0.35)",
            }}
          >
            <Icon className="w-8 h-8 text-red-500" />
          </div>

          <div>
            <p className="text-white font-bold text-sm leading-tight">{card.title}</p>
            <p className="text-gray-500 text-xs mt-0.5 leading-snug">{card.desc}</p>
          </div>
        </div>
      </div>

      {/* Connector line + dot */}
      <div className={`flex-1 flex items-center ${isLeft ? "" : "flex-row-reverse"}`}>
        <div
          className="flex-1 h-[2px]"
          style={{
            // background: isLeft
            //   ? "linear-gradient(to right, rgba(220,38,38,0.5), rgba(220,38,38,0.9))"
            //   : "linear-gradient(to left, rgba(220,38,38,0.5), rgba(220,38,38,0.9))",
            // boxShadow: "0 0 6px rgba(220,38,38,0.5)",
          }}
        />
        {/* <div
          className="flex-shrink-0 w-2.5 h-2.5 rounded-full bg-red-500"
          style={{ boxShadow: "0 0 10px rgba(220,38,38,0.9), 0 0 20px rgba(220,38,38,0.5)" }}
        /> */}
      </div>
    </motion.div>
  );
}

/* ── Centre AI Agent Template card ── */
function AgentTemplateCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="rounded-2xl h-[420px] overflow-hidden w-full"
      style={{
        background: "linear-gradient(160deg, #180000 0%, #0a0000 60%, #120000 100%)",
        border: "1px solid rgba(220,38,38,0.5)",
        boxShadow: "0 0 40px rgba(220,38,38,0.25), inset 0 0 30px rgba(220,38,38,0.07)",
      }}
    >
      {/* Top glow line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-70" />

      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-red-900/30"
        style={{ background: "rgba(180,0,0,0.08)" }}>
        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
        <span className="text-[15px] font-black uppercase tracking-[0.28em] text-red-400">
          AI Agent Template
        </span>
      </div>

      <div className="p-3 flex flex-col gap-2">
        {/* Step 1 — Incoming Call */}
        <div
          className="flex items-center justify-between rounded-xl px-4 py-3"
          style={{
            background: "rgba(180,0,0,0.18)",
            border: "1px solid rgba(220,38,38,0.5)",
            boxShadow: "0 0 14px rgba(220,38,38,0.2)",
          }}
        >
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span className="text-white font-semibold text-md">Incoming Call</span>
          </div>
          <span
            className="px-2.5 py-0.5 rounded-md text-[14px] font-bold text-white"
            style={{
              background: "rgba(220,38,38,0.85)",
              border: "1px solid rgba(255,80,80,0.5)",
            }}
          >
            Trigger
          </span>
        </div>

        {/* Arrow down */}
        <div className="flex justify-center -my-0.5">
          <ArrowDown className="w-4 h-4 text-red-500/70" />
        </div>

        {/* Step 2 — AI Greeting */}
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{
            background: "rgba(0,0,0,0.45)",
            border: "1px solid rgba(220,38,38,0.18)",
          }}
        >
          <MessageSquare className="w-4 h-4 text-red-500 flex-shrink-0" />
          <div>
            <p className="text-white font-semibold text-sm">AI Greeting</p>
            <p className="text-gray-500 text-md">Natural language response</p>
          </div>
        </div>

        {/* Arrow down */}
        <div className="flex justify-center -my-0.5">
          <ArrowDown className="w-4 h-4 text-red-500/70" />
        </div>

        {/* Step 3 — Intent Detection */}
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{
            background: "rgba(0,0,0,0.45)",
            border: "1px solid rgba(220,38,38,0.18)",
          }}
        >
          <Target className="w-4 h-4 text-red-500 flex-shrink-0" />
          <div>
            <p className="text-white font-semibold text-md">Intent Detection</p>
            <p className="text-gray-500 text-sm">Route by customer intent</p>
          </div>
        </div>

        {/* Arrow down */}
        <div className="flex justify-center -my-0.5">
          <ArrowDown className="w-4 h-4 text-red-500/70" />
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-1">
          <button
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-md font-semibold text-white"
            style={{
              background: "rgba(180,0,0,0.22)",
              border: "1px solid rgba(220,38,38,0.4)",
            }}
          >
            <Calendar className="w-3.5 h-3.5 text-red-400" />
            Book Appt
            <Check className="w-3 h-3 text-green-400" />
          </button>
          <button
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-md font-semibold text-white"
            style={{
              background: "rgba(180,0,0,0.22)",
              border: "1px solid rgba(220,38,38,0.4)",
            }}
          >
            <Phone className="w-3.5 h-3.5 text-red-400" />
            Transfer
            <ArrowRight className="w-3 h-3 text-white/50" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Bottom flow bar ── */
function FlowBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-[16.5rem] w-full rounded-2xl px-8 py-5"
      style={{
        background: "linear-gradient(90deg, #120000 0%, #0a0000 50%, #120000 100%)",
        border: "1px solid rgba(220,38,38,0.25)",
        boxShadow: "0 0 30px rgba(180,0,0,0.12), inset 0 0 20px rgba(180,0,0,0.08)",
      }}
    >
      {/* Row 1: icon + label + arrows */}
      <div className="flex items-center justify-between">
        {flowSteps.map(({ icon: Icon, label }, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(180,0,0,0.18)",
                  border: "1px solid rgba(220,38,38,0.45)",
                  boxShadow: "0 0 10px rgba(220,38,38,0.25)",
                }}
              >
                <Icon className="w-8 h-8 text-red-400" />
              </div>
              <span className="text-white text-[14px] font-medium whitespace-nowrap">{label}</span>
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

/* ── Main export ── */
export default function IndustryTemplates() {
  return (
    <section
      className="relative w-full bg-black overflow-hidden py-20 text-white"
      // style={{
      //   backgroundImage: "url('/Hero/Background9.png')",
      //   backgroundSize: "contain",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      // }}
    >
      {/* Dark overlay */}
      {/* <div className="absolute inset-0 bg-black/60 pointer-events-none" /> */}
      {/* Red center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        // style={{
        //   background:
        //     "radial-gradient(ellipse at 50% 48%, rgba(200,0,0,0.22) 0%, transparent 62%)",
        // }}
      />
      
      <img src='/bg10.png' alt="Background" className="absolute inset-0 max-w-[7xl] w-[90%] h-full object-contain mx-auto  pointer-events-none" /> 
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* ── Header ── */}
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

        {/* ── 3-column layout ── */}
        <div className=" flex h-[375px] gap-[37px] justify-center items-center ">
          {/* Left cards */}
          {/* <div className="flex h-[428px] flex-col w-[30%] justify-between gap-8  py-4">
            {leftCards.map((card, i) => (
              <SideCard key={card.num} card={card} isLeft={true} delay={i * 0.12} />
            ))}
          </div> */}
          <div className="relative w-[250px]">
          <div className='w-[250px] absolute flex justify-end items-center bottom-[24px] right-[90px]  '>
            <img src='/10.png' alt="Template Center" className=' absolute z-2 w-[250px] object-contain' />
             <div className='relative z-5 w-[70%]'>
                
             <h3 className='text-md font-bold'>Appointment Booking</h3>
             
               <p className='text-sm '>Smart scheduling with calendar sync</p>
             </div>
            </div>
             <div className='w-[250px] absolute flex justify-end items-center bottom-[253px] right-[70px]  '>
            <img src='/9.png' alt="Template Center" className=' absolute z-2 w-[250px] object-contain' />
             <div className='relative z-5 w-[70%]'>
                
             <h3 className='text-md font-bold'>Appointment Booking</h3>
             
               <p className='text-sm '>Smart scheduling with calendar sync</p>
             </div>
            </div>
            </div>

          {/* Center card */}
          <div className="px-2  w-[30%] text-center col-span-4">
            <img src='/hh-Photoroom.png' alt="Template Center" className=' absolute z-2 w-[430px] bottom-[26%] right-[420px] max-auto object-contain' />
            <p className="z-3 relative text-[12px] text-red-500 mt-3 ml-4">AI AGENT TEMPLATE</p>
            <p className="z-3 relative text-[16px] font-bold mt-3 ml-4">Incoming Call</p>
            <div className="z-3 relative">
               <h4>AI Greeting</h4>
             <p  className="z-3 relative text-[16px] font-bold mt-3 ml-4">Natural Language Processing</p>
            </div >
            <div className="z-3 relative">
               <h4>Intent Detection</h4>
             <p  className="z-3 relative text-[16px] font-bold mt-3 ml-4">Natural Language Processing</p>
            </div>
         
          </div>

          {/* Right cards */}
         <div className="relative w-[250px]">
          <div className='w-[250px] absolute flex justify-end items-center   '>
            <img src='/8.png' alt="Template Center" className=' absolute z-2 w-[250px] object-contain' />
             <div className='relative z-5 w-[70%]'>
                
             <h3 className='text-md font-bold'>Appointment Booking</h3>
             
               <p className='text-sm '>Smart scheduling with calendar sync</p>
             </div>
            </div>
             <div className='w-[250px] absolute flex justify-end items-center   '>
            <img src='/7.png' alt="Template Center" className=' absolute z-2 w-[250px] object-contain' />
             <div className='relative z-5 w-[70%]'>
                
             <h3 className='text-md font-bold'>Appointment Booking</h3>
             
               <p className='text-sm '>Smart scheduling with calendar sync</p>
             </div>
            </div>
            </div>
        </div>
      
        {/* ── Bottom flow bar ── */}
        <FlowBar />

        {/* ── Feature pills bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3"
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
              style={{
                background: "rgba(180,0,0,0.08)",
                border: "1px solid rgba(220,38,38,0.2)",
              }}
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
    </section>
  );
}
