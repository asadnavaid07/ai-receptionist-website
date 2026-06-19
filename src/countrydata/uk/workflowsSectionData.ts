import {
  Calendar,
  Zap,
  MessageSquare,
  Shield,
  GitBranch,
  Check,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  Plug,
} from "lucide-react";

export const workflowsSectionData = {
  eyebrow: "Industry-Ready Templates",

  heading: "Ready-Made Flows for the Way Your",
  headingHighlight: "Business Actually Runs",

  description:
    "No blank page, no guesswork. Every template here was built around how UK businesses genuinely handle their calls. Pick the one closest to your set-up, tweak the voice and tone to match your brand, and you're live in minutes, not weeks.",

  leftTemplates: [
    {
      icon: Calendar,
      title: "Appointment Booking",
      desc: "Smart scheduling, synced straight to your calendar.",
      color: "from-red-500 to-red-600",
    },
    {
      icon: Zap,
      title: "Lead Qualification",
      desc: "Every inquiry scored and routed the moment it comes in.",
      color: "from-orange-500 to-amber-600",
    },
  ],

  rightTemplates: [
    {
      icon: MessageSquare,
      title: "Customer Support",
      desc: "Sorts out common issues before they ever need to be escalated.",
      color: "from-emerald-500 to-green-600",
    },
    {
      icon: Shield,
      title: "Payment Recovery",
      desc:
        "Handles overdue payment conversations with the right tone: firm, fair, and not awkward.",
      color: "from-rose-700 to-red-800",
    },
  ],

  flow: {
    title: "Callacy AI Agent Template",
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
      title: "AI Greeting",
      desc: "Natural-sounding response",
      color: "from-rose-500 to-pink-500",
      boxClass:
        "bg-rose-50 dark:bg-rose-900/30 border-rose-200 dark:border-rose-700",
    },
    intent: {
      icon: GitBranch,
      title: "Intent Detection",
      desc: "Routes by what the customer actually needs",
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
        label: "Transfer to Human",
        className:
          "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-700",
        iconClassName: "text-red-600",
      },
    ],
  },

  featureCards: [
    {
      icon: PhoneIncoming,
      title: "Inbound Campaigns",
      desc:
        "Every incoming call is handled by an agent that knows your business, answers your most common questions, and follows your exact process, only escalating what genuinely needs a person. Hold times disappear; resolution rates go up.",
      iconGradient: "from-red-700 to-red-800",
      hoverBorder: "hover:border-red-500/50",
      hoverShadow: "0 0 40px rgba(220, 38, 38, 0.35)",
      glow: "bg-red-500/10",
    },
    {
      icon: PhoneOutgoing,
      title: "Outbound Campaigns",
      desc:
        "Callacy gets in touch, so your team doesn't have to. Re-engagement calls, appointment reminders, follow-up sequences, all natural-sounding, all automated. No robocalls, no scripts that sound like scripts.",
      iconGradient: "from-rose-500 to-pink-500",
      hoverBorder: "hover:border-pink-500/50",
      hoverShadow: "0 0 40px rgba(236, 72, 153, 0.35)",
      glow: "bg-pink-500/10",
    },
    {
      icon: Plug,
      title: "Integrations",
      desc:
        "Works with UK phone providers and plugs straight into the tools your team already uses, so nothing needs to be rebuilt from scratch.",
      iconGradient: "from-orange-500 to-yellow-500",
      hoverBorder: "hover:border-yellow-500/50",
      hoverShadow: "0 0 40px rgba(251, 191, 36, 0.35)",
      glow: "bg-yellow-400/10",
    },
  ],
};