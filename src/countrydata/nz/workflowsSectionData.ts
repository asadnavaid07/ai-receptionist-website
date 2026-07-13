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
  BadgeDollarSign,
} from "lucide-react";

export const workflowsSectionData = {
  eyebrow: "TEMPLATES BUILT AROUND REAL NZ CALL PATTERNS",

  heading: "Pre-Built Flows for How",
  headingHighlight: "New Zealand Businesses Actually Take Calls",

  description:
    "There's no need to start from scratch. Every template is shaped around how businesses in your industry are actually called, so you're adjusting details rather than building from nothing.",

  leftTemplates: [
    {
      icon: Calendar,
      title: "Booking Requests",
      desc: "Calendar-linked scheduling handled live.",
      color: "from-red-500 to-red-600",
    },
    {
      icon: ClipboardList,
      title: "Inquiry Screening",
      desc: "Prospects sorted and routed on the spot.",
      color: "from-orange-500 to-amber-600",
    },
  ],

  rightTemplates: [
    {
      icon: MessageSquare,
      title: "Support Calls",
      desc: "Common questions resolved without a queue.",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: BadgeDollarSign,
      title: "Overdue Payments",
      desc: "Calm, effective conversations that get results.",
      color: "from-rose-700 to-red-800",
    },
  ],

  flow: {
    title: "New Zealand Front Desk Flow Template",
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
      desc: "Natural, local Kiwi business response",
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
      title: "Calls Coming In",
      desc:
        "Every inbound call is answered by an agent who already understands your business, your common questions, and when to hand things over to a person.",
      iconGradient: "from-red-700 to-red-800",
      hoverBorder: "hover:border-red-500/50",
      hoverShadow: "0 0 40px rgba(220, 38, 38, 0.35)",
      glow: "bg-red-500/10",
    },
    {
      icon: PhoneOutgoing,
      title: "Calls Going Out",
      desc:
        "Reminders, re-engagement, and follow-up calls run automatically, freeing your team from the dialing.",
      iconGradient: "from-rose-500 to-pink-500",
      hoverBorder: "hover:border-pink-500/50",
      hoverShadow: "0 0 40px rgba(236, 72, 153, 0.35)",
      glow: "bg-pink-500/10",
    },
    {
      icon: Plug,
      title: "Connected Tools",
      desc:
        "Callacy works alongside the software you already use, so your existing setup doesn't need to change.",
      iconGradient: "from-orange-500 to-yellow-500",
      hoverBorder: "hover:border-yellow-500/50",
      hoverShadow: "0 0 40px rgba(251, 191, 36, 0.35)",
      glow: "bg-yellow-400/10",
    },
  ],
};
