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
  icon: string;
  title: string;
  desc: string;
}

const agentCards: AgentCard[] = [
  {
    icon: "/industry/healthcare.webp",
    title: "Healthcare Agent",
    desc: "Appointment booking, symptom check, health guidance",
  },
  {
    icon: "/industry/real-estate.webp",
    title: "Real Estate Agent",
    desc: "Property search, listings, price trends, dealer connect",
  },
  {
    icon: "/industry/finance.webp",
    title: "Finance Agent",
    desc: "Investment advice, loan options, budgeting support",
  },
  {
    icon: "/industry/home-service.webp",
    title: "Home Services Agent",
    desc: "Book repairs, technician dispatch, 24/7 emergency support",
  },
  {
    icon: "/industry/education.webp",
    title: "Education Agent",
    desc: "Find courses, scholarships, career guidance",
  },
  {
    icon: "/industry/ecommerce.webp",
    title: "E-commerce Agent",
    desc: "Product search, price comparison, order tracking",
  },
  {
    icon: "/industry/legal.webp",
    title: "Legal Agent",
    desc: "Document drafting, lawyer consultation, compliance",
  },
  {
    icon: "/industry/travel.webp",
    title: "Travel Agent",
    desc: "Flight bookings, hotel reservations, itinerary planning",
  },
  {
    icon: "/industry/food.webp",
    title: "Food & Dining Agent",
    desc: "Restaurant bookings, meal planning, nutrition advice",
  },
  {
    icon: "/industry/auto.webp",
    title: "Automotive Agent",
    desc: "Vehicle purchase, insurance, maintenance scheduling",
  },
  {
    icon: "/industry/fitness.webp",
    title: "Fitness & Wellness Agent",
    desc: "Workout plans, diet tracking, wellness coaching",
  },
  {
    icon: "/industry/job.webp",
    title: "Job Search Agent",
    desc: "Job matching, resume building, interview prep",
  },
  {
    icon: "/industry/government.webp",
    title: "Government Services Agent",
    desc: "License renewals, document filing, benefit claims",
  },
  {
    icon: "/industry/locksmith.webp",
    title: "Locksmith Agent",
    desc: "Lock installation, key replacement, 24/7 lockout help",
  },
  {
    icon: "/industry/market.webp",
    title: "Market Research Agent",
    desc: "Survey automation, data collection, insights analysis",
  },
  {
    icon: "/industry/security.webp",
    title: "Security Agent",
    desc: "Threat monitoring, incident reporting, safety protocols",
  },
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
    backgroundImage: "url('/bg6.webp')",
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
                <div className="relative flex justify-center items-center max-w-[400px] h-[175px]  ">
                  {/* inner border */}
                  <img loading="lazy" src={Icon} alt={agent.title} className="absolute z-4 inset-0 w-full h-full object-fill pointer-events-none" />
                 <div className='w-[90%] flex justify-center items-end relative z-5'>
                   <div className="flex items-center ml-[7rem] gap-3 mb-2">
                     
                   </div>
                   <div className="flex   flex-col justify-between">
                     <h4 className=" font-bold text-md leading-tight text-red-600">{agent.title}</h4>
                     <h5 className="text-sm text-white mb-2">Agent</h5>
                     <div className="h-[2px] w-[10px] bg-red-600"></div>
                     <p className="text-white text-xs leading-relaxed w-[85%]">{agent.desc}</p>
                     
                   </div>
                   <div className="flex items-end justify-end">
                    <div 
  className="
    w-[30px] h-[30px]
    rounded-full
    flex items-center justify-center
    bg-[#120000]
    border-[1px]  mt-[100%] border-[#C20000]
    shadow-[inset_0_4px_68.2px_7px_rgba(121,0,0,0.51),0_0_41.8px_4px_rgba(255,0,0,0.25)]
  "
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="w-[14px] h-[14px]"
  >
    <path
      d="M8 5L16 12L8 19"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</div>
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
