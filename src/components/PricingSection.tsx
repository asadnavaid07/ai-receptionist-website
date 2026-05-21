import { motion } from "framer-motion";
import { Gift, Check } from "lucide-react";

const CLIP = "polygon(12px 0%,calc(100% - 12px) 0%,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,12px 100%,0% calc(100% - 12px),0% 12px)";
const GLOW_OUTER = "drop-shadow(0 0 1.5px rgba(220,38,38,0.7)) drop-shadow(0 0 14px rgba(220,38,38,0.3))";
const GLOW_OUTER_STRONG = "drop-shadow(0 0 2px rgba(220,38,38,0.95)) drop-shadow(0 0 28px rgba(220,38,38,0.6)) drop-shadow(0 0 50px rgba(220,38,38,0.25))";

interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  tagline: string;
  features: string[];
  buttonLabel: string;
  popular?: boolean;
  icon?:any
}

const plans: PricingPlan[] = [
  {
    name: "Pay As You Go",
    price: "$0.25",
    period: "/min",
    tagline: "No commitment, pay per use",
    icon: '/pricing/icon1.webp',
    features: [
      "1 month free",
      "Pay $0.25/min after trial",
      "3 AI agents",
      "3 concurrent calls",
      "1 free phone number",
      "Basic analytics",
      "Email support",
      "Quote, Invoice & Appointment Automation",
    ],
    buttonLabel: "Get Started",
  },
  {
    name: "Starter",
    price: "$89",
    period: "/month",
    tagline: "Perfect for small businesses",
    icon: '/pricing/icon2.webp',
    features: [
      "500 minutes/month",
      "1 AI agents",
      "2 concurrent calls",
      "1 free phone number",
      "Basic analytics",
      "Email support",
      "$0.12/min overage",
      "Quote, Invoice & Appointment Automation",
    ],
    buttonLabel: "Get Started",
  },
  {
    name: "Professional",
    price: "$249",
    period: "/month",
    tagline: "For growing teams",
    popular: true,
    icon: '/pricing/icon3.webp',
    features: [
      "1,800 minutes/month",
      "10 AI agents",
      "5 concurrent calls",
      "1 free phone number",
      "5 NL Workflow Automations/month",
      "Priority support",
      "CRM integrations",
      "$0.10/min overage",
      "Quote, Invoice & Appointment Automation",
    ],
    buttonLabel: "Get Started →",
  },
  {
    name: "Enterprise",
    price: "Custom",
    tagline: "For large organizations",
    icon: '/pricing/icon4.webp',
    features: [
      "Unlimited minutes",
      "Unlimited agents",
      "Unlimited concurrent calls",
      "1 free phone number",
      "Unlimited NL Workflow Automations",
      "Dedicated support",
      "Dedicated phone",
      "SLA guarantee",
      "Quote, Invoice & Appointment Automation",
    ],
    buttonLabel: "Get Started",
  },
];

function ChamferedCard({
  children,
  className = "",
  strong = false,
}: {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <div className="h-full">
      <div
      
        className={`relative h-full ${className}`}
      >
       <img loading="lazy"
  src={strong?"/pricing/bg2.webp":"/pricing/bg.webp"}
  alt="Background"
  className={`absolute z-1 pointer-events-none ${
    strong
      ? "inset-0 w-full h-[105%] object-fill"
      : "inset-0 w-full h-[105%] object-fill"
  }`}
/>
        <div className="relative z-20" />
        {children}
      </div>
    </div>
  );
}

export default function PricingSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundColor: "#070000",
    backgroundImage: "url('/bg7.webp')",
  }}
    >
    
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(220,38,38,0.12) 0%, rgba(220,38,38,0.04) 45%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-800/50 bg-red-950/30 text-red-400 text-sm font-medium mb-5">
            <Gift className="w-4 h-4" />
            Every new account gets 1 month free — capped at 90 min
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-gray-400 text-base max-w-xl mx-auto">
            Start with a <span className="text-white font-semibold">1 month free</span>, no credit card required. Scale as you grow.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={plan.popular ? " h-full" : " h-full "}
            >
              <ChamferedCard strong={plan.popular} className="p-6 flex flex-col h-full">
                {/* Popular badge */}
                {plan.popular && (
                  <div className="flex absolute top-[10px] right-[86px] z-10 justify-center mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white tracking-wide shadow-[0_0_12px_rgba(220,38,38,0.7)]">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Plan name & tagline */}
                <img loading="lazy" src={plan.icon} alt="Plan Icon" className=" w-16 h-16 mt-4 z-10 mx-auto object-contain " />
                <h3 className="text-white font-black z-10 text-xl mb-1 text-center">{plan.name}</h3>
                <p className="text-gray-500 text-xs z-10 text-center  mb-4">{plan.tagline}</p>

                {/* Price */}
                <div className="mb-5 z-10 mx-auto">
                  <span className="text-white font-black z-10 text-center text-4xl">{plan.price}</span>
                  {plan.period && (
                    <span className="text-gray-500 text-sm z-10 text-center ml-1">{plan.period}</span>
                  )}
                </div>

                {/* Divider */}
                <div className="w-[50px] mx-auto h-px z-10 bg-red-900/40 mb-2" />

                {/* Features */}
                <ul className="flex flex-col z-10  gap-2.5  mb-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                {plan.popular ? (
                  <button className="w-full z-10 mb-3 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-b from-red-500 to-red-700 shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:shadow-[0_0_30px_rgba(220,38,38,0.7)] transition-all hover:scale-[1.02]">
                    {plan.buttonLabel}
                  </button>
                ) : (
                  <button className="w-full mt-auto z-10 mb-6   py-3 rounded-xl font-bold text-sm text-white border border-red-800/60 bg-red-950/30 hover:bg-red-950/60 hover:border-red-600/60 transition-all hover:scale-[1.02]">
                    {plan.buttonLabel}
                  </button>
                )}
              </ChamferedCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
