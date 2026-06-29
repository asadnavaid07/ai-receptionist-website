import { MessageSquare, Brain, Clock, Phone } from "lucide-react";

export const workflowSectionData = {
  hero: {
    eyebrow: "TRAINED ON YOUR BUSINESS. READY IN HOURS.",
    heading: "Walk It Through Your Business Once.",
    headingHighlight: "It Runs Your Front Desk From There.",
    description:
      "You do not need to learn new software or configure complicated systems. Walk Callacy through how your business works in plain language, and it builds a front desk operation around exactly that. Canadian businesses across every province are up and running the same day without any technical help whatsoever.",
    stats: [
      {
        value: "100%",
        label: "Configured Around Your Business",
      },
      {
        value: "Same Day",
        label: "Average Time From Signup to Live",
      },
    ],
    ctaText: "Start Your Free Month",
    ctaHref: "https://app.callacy.com/signup",
    instruction:
      "We are a Canadian service business. We want calls answered professionally, bookings confirmed during business hours, urgent callers transferred to our team, common questions answered automatically, and every call summarized after it ends.",
    compiledWorkflow: [
      {
        icon: "🗓️",
        step: "Schedule",
        desc: "Every Monday, 09:00, recurring",
        color: "text-blue-400",
      },
      {
        icon: "🔍",
        step: "Filter",
        desc: "Leads from the last 7 days, no booking",
        color: "text-violet-400",
      },
      {
        icon: "📞",
        step: "Call",
        desc: "Outbound AI call, re-engagement",
        color: "text-amber-400",
      },
      {
        icon: "📅",
        step: "Book",
        desc: "If interested, auto-book into calendar",
        color: "text-emerald-400",
      },
      {
        icon: "💬",
        step: "SMS",
        desc: "No answer, follow-up text in 2 hours",
        color: "text-pink-400",
      },
    ],
  },

  howItWorks: {
    eyebrow: "UP AND RUNNING THE SAME DAY",
    heading: "From Setup to Live in",
    headingHighlight: "4 Simple Steps",
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Walk It Through Your Business",
        desc:
          "Describe what you offer, who your customers are, and how you want calls handled day to day. No forms to fill, no developers to hire, no technical knowledge required at any point.",
        tags: [
          "Plain-language setup",
          "No developers required",
          "Built around your business",
        ],
        gradient: "from-blue-500 to-indigo-600",
        shadow: "shadow-blue-500/30",
        glow: "group-hover:shadow-blue-500/20",
        label:
          "bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-800/50",
        tagColor: "text-blue-600 dark:text-blue-400",
      },
      {
        step: "02",
        icon: Brain,
        title: "Shape Your Front Desk Agent",
        desc:
          "Choose the voice, name, tone, and personality that fits your brand. Set what your agent asks callers, how it responds to common situations, and when your actual team should be brought in.",
        tags: ["Custom voice", "Brand personality", "Human handoff rules"],
        gradient: "from-violet-500 to-purple-600",
        shadow: "shadow-violet-500/30",
        glow: "group-hover:shadow-violet-500/20",
        label:
          "bg-violet-50 dark:bg-violet-950/40 border-violet-200/80 dark:border-violet-800/50",
        tagColor: "text-violet-600 dark:text-violet-400",
      },
      {
        step: "03",
        icon: Phone,
        title: "Keep Your Existing Number",
        desc:
          "Forward your current Canadian business number to Callacy or get a fresh local number through us. Your customers call the same number they always have and notice absolutely nothing different.",
        tags: ["Keep your number", "Local Canadian numbers", "Simple forwarding"],
        gradient: "from-amber-500 to-orange-500",
        shadow: "shadow-amber-500/30",
        glow: "group-hover:shadow-amber-500/20",
        label:
          "bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/50",
        tagColor: "text-amber-600 dark:text-amber-400",
      },
      {
        step: "04",
        icon: Clock,
        title: "Your Front Desk Goes Live",
        desc:
          "From the moment you switch it on, every call is handled. You receive a full written summary after each conversation so you stay informed without ever having to sit by the phone.",
        tags: ["Live same day", "Every call handled", "Written call summaries"],
        gradient: "from-emerald-500 to-teal-500",
        shadow: "shadow-emerald-500/30",
        glow: "group-hover:shadow-emerald-500/20",
        label:
          "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/80 dark:border-emerald-800/50",
        tagColor: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    capabilityTags: [
      "Same-Day Setup",
      "Configured Around Your Business",
      "Canadian Number Forwarding",
      "Local Number Options",
      "Custom Voice and Tone",
      "Human Call Transfer",
      "Appointment Booking",
      "FAQ Handling",
      "Written Call Summaries",
      "No Technical Help Required",
    ],
  },
};