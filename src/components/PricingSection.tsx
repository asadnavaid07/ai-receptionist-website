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
}

const plans: PricingPlan[] = [
  {
    name: "Pay As You Go",
    price: "$0.25",
    period: "/min",
    tagline: "No commitment, pay per use",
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
    <div style={{ filter: strong ? GLOW_OUTER_STRONG : GLOW_OUTER }}>
      <div
        style={{
          clipPath: CLIP,
          background: strong
            ? "linear-gradient(135deg, #2a0000 0%, #140000 50%, #1e0000 100%)"
            : "linear-gradient(135deg, #1a0000 0%, #0d0000 50%, #120000 100%)",
        }}
        className={`relative overflow-hidden ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-red-950/10 pointer-events-none" />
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
    backgroundImage: "url('/bg7.png')",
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
              className={plan.popular ? "lg:-mt-4" : ""}
            >
              <ChamferedCard strong={plan.popular} className="p-6 flex flex-col h-full">
                {/* Popular badge */}
                {plan.popular && (
                  <div className="flex justify-center mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white tracking-wide shadow-[0_0_12px_rgba(220,38,38,0.7)]">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Plan name & tagline */}
                <h3 className="text-white font-black text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-xs mb-4">{plan.tagline}</p>

                {/* Price */}
                <div className="mb-5">
                  <span className="text-white font-black text-4xl">{plan.price}</span>
                  {plan.period && (
                    <span className="text-gray-500 text-sm ml-1">{plan.period}</span>
                  )}
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-red-900/40 mb-5" />

                {/* Features */}
                <ul className="flex flex-col gap-2.5 flex-1 mb-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                {plan.popular ? (
                  <button className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-b from-red-500 to-red-700 shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:shadow-[0_0_30px_rgba(220,38,38,0.7)] transition-all hover:scale-[1.02]">
                    {plan.buttonLabel}
                  </button>
                ) : (
                  <button className="w-full py-3 rounded-xl font-bold text-sm text-white border border-red-800/60 bg-red-950/30 hover:bg-red-950/60 hover:border-red-600/60 transition-all hover:scale-[1.02]">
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
