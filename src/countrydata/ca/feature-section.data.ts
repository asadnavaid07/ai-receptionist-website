import {
  Calendar,
  ClipboardList,
  MessageCircleQuestion,
  PhoneForwarded,
  Clock3,
  Languages,
  Headphones,
  GitBranch,
  Shield,
} from "lucide-react";

export const featuresSectionData = {
  badgeText: "ONE SETUP. YOUR ENTIRE FRONT OFFICE COVERED.",

  headingOne: "Your Front Desk Working",
  headingOneHighlight: "Around the Clock. Without the Overhead.",

  description:
    "Hiring a front desk team means salaries, sick days, training, and turnover. Callacy replaces that entire function at a fraction of the cost. Every call handled, every lead saved, every appointment locked in, whether your team is on the floor, in a meeting, or fast asleep.",

  actionIntroText: "WITH ONE SETUP, CALLACY CAN HANDLE:",

  actionItems: [
    {
      icon: Calendar,
      trigger: "Appointment Booking",
      action:
        "Customers call and leave with a confirmed booking. No follow-up texts, no scheduling links, no back and forth. The slot is locked in before they hang up.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: ClipboardList,
      trigger: "Lead Capture",
      action:
        "New callers never fall through the cracks. Every name, number, and reason for calling gets logged automatically so you wake up each morning knowing exactly who needs a follow-up.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: MessageCircleQuestion,
      trigger: "FAQ Handling",
      action:
        "Your hours, your pricing, your location, your services. Callacy fields the questions your team answers on repeat so they can put their energy where it actually counts.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: PhoneForwarded,
      trigger: "Warm Call Transfer",
      action:
        "When a caller genuinely needs a human, Callacy prepares a quick summary and passes the call over cleanly. Your team always knows the context before they say hello.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Clock3,
      trigger: "Round the Clock Availability",
      action:
        "Long weekends, state holidays, late evenings. Canadian customers call at all hours and Callacy is there for every single one of them, without overtime pay or scheduling headaches.",
      color: "from-slate-500 to-slate-700",
    },
    {
      icon: Languages,
      trigger: "Bilingual Call Handling",
      action:
        "Serve your English and French speaking customers with equal care. Callacy handles both languages naturally, which matters whether you are based in Montreal, Moncton, or anywhere in between.",
      color: "from-red-500 to-rose-500",
    },
  ],

  reinforcementText:
    "This is not just call answering. It is your front office running automatically: booking appointments, capturing leads, answering repeat questions, transferring urgent calls, and staying available around the clock.",

  reinforcementHeading: "Callacy covers your",
  reinforcementHighlight: "entire front office.",

  capabilityItems: [
    {
      href: "/ai-phone-answering",
      icon: Headphones,
      title: "AI Phone Answering",
      description:
        "Every call gets answered professionally, even when your team is busy, unavailable, or off the clock.",
      iconColor: "from-blue-500 to-cyan-500",
    },
    {
      href: "/voice-workflow-automation",
      icon: GitBranch,
      title: "Voice Workflow Automation",
      description:
        "Calls turn into real actions automatically, from bookings and lead capture to call summaries and team notifications.",
      iconColor: "from-purple-500 to-violet-500",
    },
    {
      href: "/white-label-ai-calling",
      icon: Shield,
      title: "White-Label Calling",
      description:
        "Launch Callacy under your own brand and offer AI front desk automation to your own customers.",
      iconColor: "from-red-700 to-red-800",
    },
  ],
};