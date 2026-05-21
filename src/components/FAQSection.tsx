import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhoneCall,
  Settings,
  Briefcase,
  CreditCard,
  ChevronDown,
  Star,
  Clock,
  Phone,
  Shield,
} from "lucide-react";

const CLIP = "polygon(12px 0%,calc(100% - 12px) 0%,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,12px 100%,0% calc(100% - 12px),0% 12px)";
const GLOW_OUTER = "drop-shadow(0 0 1.5px rgba(220,38,38,0.7)) drop-shadow(0 0 14px rgba(220,38,38,0.3))";

interface Tab {
  id: string;
  label: string;
  icon: React.ElementType;
}

const tabs: Tab[] = [
  { id: "ai-calling", label: "AI Calling", icon: PhoneCall },
  { id: "automation", label: "Automation", icon: Settings },
  { id: "business", label: "Business Features", icon: Briefcase },
  { id: "pricing", label: "Pricing & Setup", icon: CreditCard },
];

interface FAQItem {
  q: string;
  a: string;
}

const faqsByTab: Record<string, FAQItem[]> = {
  "ai-calling": [
    {
      q: "How does Callacy handle inbound calls?",
      a: "Callacy answers every inbound call instantly with a natural-sounding AI voice agent. It understands caller intent, collects information, books appointments, answers FAQs, and routes complex calls to a live agent — all without hold music or IVR menus.",
    },
    {
      q: "How natural does the AI voice sound?",
      a: "Callacy uses state-of-the-art neural text-to-speech models trained on thousands of hours of human speech. Callers frequently can't tell they're speaking with an AI. You can also choose from a variety of voices and accents to match your brand tone.",
    },
    {
      q: "What happens if the AI can't handle a call?",
      a: "When the AI detects a query beyond its configured scope, it gracefully acknowledges the limitation and seamlessly transfers the call to a live human agent with a full call summary pre-loaded — so your team can pick up right where the AI left off.",
    },
    {
      q: "Can a human agent jump into a live call?",
      a: "Yes. Callacy supports live call monitoring and warm transfer. A human agent can listen in at any time and jump into the conversation with a single click via the live dashboard. The AI will gracefully hand off without any disruption to the caller.",
    },
    {
      q: "Can I keep my existing phone number?",
      a: "Absolutely. Callacy supports full number porting so you can keep your existing business phone number. We also provide free dedicated phone numbers for every account, and support call forwarding from any carrier.",
    },
  ],
  "automation": [
    {
      q: "What workflows can the AI trigger automatically?",
      a: "Callacy can trigger CRM updates, appointment bookings, invoice creation, follow-up SMS or email sequences, Slack notifications, and custom webhooks — all based on the outcome of a call.",
    },
    {
      q: "Can I build custom automations without code?",
      a: "Yes. Professional and Enterprise plans include Natural Language Workflow Automations. Just describe in plain English what should happen after a call, and Callacy will configure the automation for you.",
    },
    {
      q: "Which CRMs and tools does Callacy integrate with?",
      a: "Callacy integrates natively with HubSpot, Salesforce, Zoho, GoHighLevel, Google Calendar, Calendly, and hundreds more via Zapier and webhooks. Enterprise accounts get custom integration support.",
    },
    {
      q: "Can the AI send follow-up messages after a call?",
      a: "Yes. You can configure post-call sequences including SMS confirmations, email receipts, appointment reminders, and review requests — all triggered automatically based on call outcomes.",
    },
    {
      q: "How are call recordings and transcripts handled?",
      a: "Every call is automatically transcribed, summarised, and stored in your dashboard. You can search transcripts, flag important calls, export data, and connect recordings to CRM records.",
    },
  ],
  "business": [
    {
      q: "Does Callacy support multiple locations or brands?",
      a: "Yes. Enterprise accounts support multi-location management with separate agents, phone numbers, and analytics per location — all managed from a single dashboard.",
    },
    {
      q: "Is Callacy HIPAA compliant for healthcare?",
      a: "Yes. Callacy offers HIPAA-compliant call handling, with BAA agreements available for healthcare customers. All recordings and transcripts are encrypted at rest and in transit.",
    },
    {
      q: "Can Callacy handle outbound campaigns?",
      a: "Yes. In addition to inbound handling, Callacy supports outbound AI calling campaigns for appointment reminders, lead follow-ups, payment reminders, and customer surveys.",
    },
    {
      q: "What analytics does Callacy provide?",
      a: "Callacy's live dashboard shows call volume, resolution rate, average call duration, sentiment analysis, conversion tracking, and agent performance — updated in real time.",
    },
    {
      q: "Can I white-label Callacy for my clients?",
      a: "Yes. Callacy is 100% white-label ready on Enterprise plans. You can rebrand the dashboard, agents, and all customer-facing touchpoints with your own branding.",
    },
  ],
  "pricing": [
    {
      q: "What is included in the free trial?",
      a: "Every new account automatically receives 1 month free, capped at 90 minutes of AI call time. No credit card is required to start. You get full access to all features on your chosen plan during the trial.",
    },
    {
      q: "Can I change plans at any time?",
      a: "Yes. You can upgrade or downgrade your plan at any time from the billing dashboard. Upgrades take effect immediately; downgrades apply at the next billing cycle.",
    },
    {
      q: "What happens if I go over my monthly minutes?",
      a: "Overage is billed at your plan's per-minute rate ($0.10–$0.12/min for Starter and Professional). You'll receive a usage alert at 80% and 100% of your limit so there are no surprises.",
    },
    {
      q: "How long does setup take?",
      a: "Most customers are live within 30 minutes. Just enter your business details, choose a template, configure your agent's responses, and connect your phone number. No coding or technical knowledge required.",
    },
    {
      q: "Is there a contract or minimum commitment?",
      a: "No. All plans are month-to-month with no lock-in contracts. Enterprise customers can optionally sign annual agreements for discounted rates and dedicated SLA guarantees.",
    },
  ],
};

const bottomStats = [
  { icon: Star, value: "20+", label: "Platform Features" },
  { icon: Clock, value: "30 min", label: "Avg. Setup Time" },
  { icon: Phone, value: "24/7", label: "AI Call Coverage" },
  { icon: Shield, value: "100%", label: "White-label Ready" },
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

function AccordionItem({ item, isOpen, onToggle }: any) {
  return (
    <div
      className="
        relative mb-5 overflow-hidden
        min-h-[78px]
        rounded-[10px]
        border border-[#7a0000]
        bg-[#050100]
        px-8 py-6
        shadow-[0_0_26px_rgba(160,0,0,0.25),inset_0_18px_65px_rgba(121,19,19,0.38)]
      "
    >
      {/* top glow */}
      <div className="absolute inset-x-0 top-0 h-[50px] bg-gradient-to-b from-[#7c0000]/45 to-transparent pointer-events-none" />

      {/* left red line */}
      <div className="absolute left-5 top-6 bottom-6 w-[2px] bg-[#ff0000]" />

      <button
        type="button"
        onClick={onToggle}
        className="relative z-10 flex w-full items-center justify-between gap-6 text-left pl-6"
      >
        <h3 className="text-white text-[20px] font-bold">
          {item.q}
        </h3>

        <span
          className={`text-[#ff1a1a] text-[24px] leading-none transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>

      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="relative z-10 overflow-hidden"
      >
        <p className="pl-6 pt-5 text-[13px] md:text-[17px] leading-[27px] text-gray-300 max-w-[92%]">
          {item.a}
        </p>
      </motion.div>
    </div>
  );
}

export default function FAQSection() {
  const [activeTab, setActiveTab] = useState<string>("ai-calling");
  const [openIndex, setOpenIndex] = useState<number>(0);

  const currentFaqs = faqsByTab[activeTab] ?? [];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setOpenIndex(0);
  };

  return (
    <section
      className="relative w-full overflow-hidden py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundColor: "#070000",
    backgroundImage: "url('/Faq/bg.webp')",
  }}>
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(220,38,38,0.11) 0%, rgba(220,38,38,0.04) 45%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-800/50 bg-red-950/30 text-red-400 text-sm font-medium mb-5">
            💬 Got Questions?
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Frequently Asked{" "}
            <span className="text-red-500">Questions</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base max-w-xl mx-auto">
            Everything you need to know about Callacy's AI calling, automation, and business features.
          </p>
        </motion.div>

        {/* Tab buttons */}
        <motion.div
  initial={{ opacity: 0, y: 16 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.45, delay: 0.1 }}
  className="flex flex-wrap gap-3 justify-center mb-8"
>
  {tabs.map((tab) => {
    const Icon = tab.icon;
    const isActive = activeTab === tab.id;

    return (
      <button
        key={tab.id}
        onClick={() => handleTabChange(tab.id)}
        className={`
          inline-flex items-center gap-2
          px-6 py-3
          rounded-[14px]
          text-[17px] font-semibold
          border transition-all duration-300
          ${
            isActive
              ? "bg-gradient-to-b from-red-500 to-[#8b0000] text-white border-[#ff2a2a] shadow-[0_0_18px_rgba(255,0,0,0.65),inset_0_0_18px_rgba(255,255,255,0.15)]"
              : "bg-[#070000] text-white/80 border-[#7a0000] shadow-[inset_0_0_18px_rgba(255,0,0,0.15),0_0_10px_rgba(255,0,0,0.18)] hover:border-[#ff1a1a] hover:text-white"
          }
        `}
      >
        <Icon
          className={`w-4 h-4 ${
            isActive ? "text-[#ffd400]" : "text-white/70"
          }`}
        />
        {tab.label}
      </button>
    );
  })}
</motion.div>

        {/* Accordion */}
        <AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.25 }}
    className="space-y-5"
  >
    {currentFaqs.map((item, i) => (
      <AccordionItem
        key={`${activeTab}-${i}`}
        item={item}
        isOpen={openIndex === i}
        onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
        index={i}
      />
    ))}
  </motion.div>
</AnimatePresence>

        {/* Bottom stats bar */}
       <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: 0.2 }}
  className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5"
>
  {bottomStats.map((stat) => {
    const Icon = stat.icon;

    return (
      <div
        key={stat.label}
        className="
          relative h-[140px]
          rounded-[8px]
          border border-[#8b0000]
          bg-[#090101]
          overflow-hidden
          flex flex-col items-center justify-center
          shadow-[inset_0_18px_55px_rgba(121,0,0,0.48),0_0_18px_rgba(255,0,0,0.22)]
        "
      >
        {/* top red glow */}
        <div className="absolute inset-x-0 top-0 h-[65px] bg-gradient-to-b from-[#5d0000]/70 to-transparent pointer-events-none" />

        {/* icon circle */}
        <div
          className="
            relative z-10 mb-3
            w-[42px] h-[42px]
            rounded-full
            flex items-center justify-center
            bg-gradient-to-b from-[#ff1616] to-[#5c0000]
            border border-[#ff2a2a]
            shadow-[0_0_18px_rgba(255,0,0,0.65),inset_0_0_18px_rgba(255,255,255,0.16)]
          "
        >
          <Icon className="w-5 h-5 text-white" />
        </div>

        {/* value */}
        <p className="relative z-10 text-[#ff1010] font-black text-[28px] leading-none">
          {stat.value}
        </p>

        {/* label */}
        <p className="relative z-10 text-white text-[10px] mt-3">
          {stat.label}
        </p>
      </div>
    );
  })}
</motion.div>
      </div>
    </section>
  );
}
