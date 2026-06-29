import {
  Calendar,
  ClipboardList,
  MessageSquare,
  Moon,
  GitBranch,
  Check,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  Plug,
  HeartPulse,
  Repeat,
} from "lucide-react";

export const workflowsSectionData = {
  eyebrow: "FLOWS BUILT FOR HOW CANADA DOES BUSINESS",

  heading: "Pre-Built Front Desk Flows",
  headingHighlight: "for the Way Your Industry Actually Works",

  description:
    "A dental clinic in Burnaby handles very different calls than a law firm in Ottawa or a trades company in Red Deer. Callacy ships with front desk flows built specifically around how Canadian industries operate so you are productive from the very first call.",

  leftTemplates: [
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      desc:
        "For healthcare providers, service businesses, and any operation that runs on booked time.",
      color: "from-red-500 to-red-600",
    },
    {
      icon: ClipboardList,
      title: "New Client Intake",
      desc:
        "For legal, financial, and professional service businesses.",
      color: "from-orange-500 to-amber-600",
    },
    // {
    //   icon: MessageSquare,
    //   title: "General Inquiry Routing",
    //   desc:
    //     "For businesses that field a wide variety of call types. Callacy identifies what the caller needs and gets them to the right outcome without transfers that feel cold or robotic.",
    //   color: "from-emerald-500 to-green-600",
    // },
  ],

  rightTemplates: [
    {
      icon: Moon,
      title: "Out of Hours Response",
      desc:
        "A dedicated front desk flow for calls that come in after closing time. ",
      color: "from-rose-700 to-red-800",
    },
    {
      icon: HeartPulse,
      title: "Patient and Client Recall",
      desc:
        "For healthcare providers and service businesses running on repeat bookings.",
      color: "from-blue-500 to-cyan-600",
    },
    // {
    //   icon: Repeat,
    //   title: "Follow-Up Outreach",
    //   desc:
    //     "For businesses that need to check in after a completed job or initial inquiry. Callacy makes the call, gathers the response, and flags anything that needs your personal attention.",
    //   color: "from-violet-500 to-purple-600",
    // },
  ],

  flow: {
    title: "Canadian Front Desk Flow Template",
    status: "Live",
    trigger: {
      icon: Phone,
      title: "Incoming Call",
      badge: "Trigger",
      color: "from-red-700 to-red-800",
      boxClass: "bg-gradient-to-r from-red-700 to-red-800",
    },
    greeting: {
      icon: MessageSquare,
      title: "AI Front Desk Greeting",
      desc: "Natural Canadian business response",
      color: "from-rose-500 to-pink-500",
      boxClass:
        "bg-rose-50 dark:bg-rose-900/30 border-rose-200 dark:border-rose-700",
    },
    intent: {
      icon: GitBranch,
      title: "Call Type Detection",
      desc: "Understands the caller and routes the next step",
      color: "from-amber-500 to-orange-500",
      boxClass:
        "bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-700",
    },
    outcomes: [
      {
        icon: Check,
        label: "Book Appointment",
        className:
          "bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-700",
        iconClassName: "text-green-600",
      },
      {
        icon: Phone,
        label: "Route or Transfer",
        className:
          "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-700",
        iconClassName: "text-red-600",
      },
    ],
  },

  featureCards: [
    {
      icon: PhoneIncoming,
      title: "Inbound Front Desk Flows",
      desc:
        "Every incoming call is handled through a flow built around your industry. Callacy can schedule appointments, capture new client details, answer common questions, route inquiries, and make callers feel properly looked after.",
      iconGradient: "from-red-700 to-red-800",
      hoverBorder: "hover:border-red-500/50",
      hoverShadow: "0 0 40px rgba(220, 38, 38, 0.35)",
      glow: "bg-red-500/10",
    },
    {
      icon: PhoneOutgoing,
      title: "Outbound Recall and Follow-Up",
      desc:
        "Callacy can proactively reach out to patients, clients, and leads so appointments are not missed, quiet customers are re-engaged, and anything that needs your attention is flagged clearly.",
      iconGradient: "from-rose-500 to-pink-500",
      hoverBorder: "hover:border-pink-500/50",
      hoverShadow: "0 0 40px rgba(236, 72, 153, 0.35)",
      glow: "bg-pink-500/10",
    },
    {
      icon: Plug,
      title: "Built Around Canadian Businesses",
      desc:
        "From dental clinics in Burnaby to law firms in Ottawa and trades companies in Red Deer, Callacy adapts to how your industry actually handles calls instead of forcing every business into the same script.",
      iconGradient: "from-orange-500 to-yellow-500",
      hoverBorder: "hover:border-yellow-500/50",
      hoverShadow: "0 0 40px rgba(251, 191, 36, 0.35)",
      glow: "bg-yellow-400/10",
    },
  ],
};