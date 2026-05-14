import { motion } from "framer-motion";
import {
  Stethoscope,
  Building2,
  Landmark,
  GraduationCap,
  ShoppingCart,
  Gavel,
  Plane,
  Utensils,
  Car,
  Heart,
  Briefcase,
  Globe,
  Home,
  BarChart2,
  Shield,
  ChevronRight,
} from "lucide-react";

const CLIP = "polygon(11% 0, 89% 0, 100% 6%, 100% 95%, 88% 100%, 11% 100%, 0 93%, 0 8%)";
const GLOW_OUTER = "drop-shadow(0 0 1.5px rgba(220,38,38,0.7)) drop-shadow(0 0 14px rgba(220,38,38,0.3))";
const GLOW_OUTER_STRONG = "drop-shadow(0 0 2px rgba(220,38,38,0.9)) drop-shadow(0 0 20px rgba(220,38,38,0.5))";

interface FeaturedCard {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
}

const featuredCards: FeaturedCard[] = [
  {
    icon: Stethoscope,
    title: "Healthcare",
    subtitle: "Patient Experience",
    desc: "AI agents that handle patient communication end-to-end, from appointment scheduling to follow-ups, with HIPAA-compliant logging.",
    tags: ["Intelligent scheduling", "Patient intake triage", "Prescription refills", "HIPAA-compliant logging"],
  },
  {
    icon: Building2,
    title: "Real Estate",
    subtitle: "Property Management",
    desc: "Autonomous lead qualification, showing scheduling, and tenant communication that keeps your pipeline flowing 24/7.",
    tags: ["Lead pre-qualification", "Automated showings", "Maintenance requests", "Multi-property sync"],
  },
  {
    icon: Landmark,
    title: "Financial",
    subtitle: "Lending & Services",
    desc: "Compliant AI agents that handle customer inquiries, payment processing, and collections with intelligent exception handling.",
    tags: ["Loan pre-screening", "Payment reminders", "Fraud alert checks", "Complete audit trails"],
  },
];

interface AgentCard {
  icon: React.ElementType;
  title: string;
  desc: string;
}

const agentCards: AgentCard[] = [
  { icon: GraduationCap, title: "Education Agent", desc: "Find courses, scholarships, career guidance" },
  { icon: ShoppingCart, title: "E-commerce Agent", desc: "Product search, price comparison, order tracking" },
  { icon: Gavel, title: "Legal Agent", desc: "Document drafting, lawyer consultation, compliance" },
  { icon: Plane, title: "Travel Agent", desc: "Flight bookings, hotel reservations, itinerary planning" },
  { icon: Utensils, title: "Food & Dining Agent", desc: "Restaurant bookings, meal planning, nutrition advice" },
  { icon: Car, title: "Automotive Agent", desc: "Vehicle purchase, insurance, maintenance scheduling" },
  { icon: Heart, title: "Fitness & Wellness Agent", desc: "Workout plans, diet tracking, wellness coaching" },
  { icon: Briefcase, title: "Job Search Agent", desc: "Job matching, resume building, interview prep" },
  { icon: Globe, title: "Government Services Agent", desc: "License renewals, document filing, benefit claims" },
  { icon: Home, title: "Home Services Agent", desc: "Book repairs, technician dispatch, 24/7 emergency support" },
  { icon: BarChart2, title: "Market Research Agent", desc: "Survey automation, data collection, insights analysis" },
  { icon: Shield, title: "Security Agent", desc: "Threat monitoring, incident reporting, safety protocols" },
];

function ChamferedCard({ children, className = "", strong = false }: { children: React.ReactNode; className?: string; strong?: boolean }) {
  return (
    <div style={{ filter: strong ? GLOW_OUTER_STRONG : GLOW_OUTER }}>
      <div
        style={{
          clipPath: CLIP,
          background: "linear-gradient(135deg, rgba(26,0,0,0.85) 0%, rgba(13,0,0,0.80) 50%, rgba(18,0,0,0.82) 100%)",
        }}
        className={`relative overflow-hidden ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-red-950/10 pointer-events-none" />
        {children}
      </div>
    </div>
  );
}

export default function BuiltForEveryIndustry() {
  return (
   <section
  className="relative w-full overflow-hidden py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundColor: "#070000",
    backgroundImage: "url('/bg6.png')",
  }}
>
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(220,38,38,0.11) 0%, rgba(220,38,38,0.04) 45%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Built for{" "}
            <span className="text-red-500">Every Industry</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base max-w-2xl mx-auto">
            See how autonomous AI agents deliver measurable business value across industries
          </p>
        </motion.div>
       
        {/* 3 Featured Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {featuredCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                style={{ cursor: "pointer" }}
              >
                <ChamferedCard className="p-7 flex flex-col min-h-[480px] transition-all duration-300 hover:bg-red-950/10">
                  {/* Hex icon with concentric rings */}
                  <div className="relative flex items-center justify-center mb-6" style={{ width: 100, height: 100 }}>
                    <div className="absolute inset-0 rounded-full" style={{ border: "1px solid rgba(180,0,0,0.3)" }} />
                    <div className="absolute rounded-full" style={{ inset: 12, border: "1px solid rgba(200,0,0,0.45)" }} />
                    <div className="absolute rounded-full" style={{ inset: 24, border: "1px solid rgba(220,38,38,0.5)" }} />
                    <div
                      className="absolute"
                      style={{
                        inset: 30,
                        background: "linear-gradient(135deg, rgba(140,0,0,0.95), rgba(60,0,0,0.98))",
                        clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
                        boxShadow: "0 0 18px rgba(200,0,0,0.5)",
                      }}
                    />
                    <Icon className="relative z-10 w-8 h-8 text-red-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-black text-3xl mb-1">{card.title}</h3>
                  {/* Red subtitle */}
                  <p className="text-red-500 text-md font-semibold mb-2">{card.subtitle}</p>
                  {/* Red divider line */}
                  <div className="w-8 h-0.5 bg-red-600 mb-4" />
                  {/* Description */}
                  <p className="text-gray-400 text-md leading-relaxed mb-6 flex-1">{card.desc}</p>
                  {/* Tags 2-col grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-red-800/50 bg-red-950/30 text-gray-300 text-sm px-2.5 py-1.5 rounded-md text-center"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </ChamferedCard>
              </motion.div>
            );
          })}
        </div>

        {/* 12 Agent Cards 4×3 grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {agentCards.map((agent, i) => {
            const Icon = agent.icon;
            return (
              <motion.div
                key={agent.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.03 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                style={{ cursor: "pointer" }}
              >
                <div className="relative flex justify-center items-center w-[388px] h-[175px]  ">
                  {/* inner border */}
                  <img src="/scard.png" alt="Inner Border" className="absolute z-4 inset-0 w-full h-full object-cover pointer-events-none" />
                 <div className='w-[56%] flex justify-center items-center relative z-5'>
                   <div className="flex items-center gap-3 mb-2">
                     <div
                       className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                      //  style={{
                      //    background: "rgba(140,0,0,0.25)",
                      //    border: "1.5px solid rgba(220,38,38,0.6)",
                      //    boxShadow: "0 0 10px rgba(200,0,0,0.3)",
                      //  }}
                     >
                       <Icon className="w-8 h-8 text-white" />
                     </div>
                   </div>
                   <div className="flex  ml-[2rem] flex-col justify-between">
                     <h4 className="text-white font-bold text-sm leading-tight">{agent.title}</h4>
                     <p className="text-gray-400 text-xs leading-relaxed w-[85%]">{agent.desc}</p>
                     
                   </div>
                 </div>
                 
               

                  {/* top-right cut accent */}
               

                  {/* bottom-left red strip */}
                

                  {/* dots top-right */}
               

                  {/* icon circle — vertically centered */}
                 

                  {/* text — vertically centered */}
                  

                  {/* arrow */}
                  
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
