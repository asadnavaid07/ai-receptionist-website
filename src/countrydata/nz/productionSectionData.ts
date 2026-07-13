import { Sparkles, MessageSquare, Zap, Globe } from "lucide-react";

export const productionSectionData = {
  eyebrow: "ANSWERING REAL CALLS IN HALF AN HOUR",

  heading: "From Sign-Up to Live Calls,",
  headingHighlight: "Start to Finish",

  description:
    "There's no IT department to loop in and no lengthy build. Set up your agent, and it's answering calls on your actual business number, whether you're a sole trader or running a call center.",

  steps: [
    {
      number: "1",
      badge: "SETUP",
      title: "Set Up Your Agent",
      description:
        "Start with a ready-made template or a blank slate. Write your instructions plainly, choose a voice, and have it configured within minutes.",
      tags: ["Ready-Made Templates", "Choose a Voice", "Configured in Minutes"],
      icon: Sparkles,
      gradient: "from-red-700 to-red-800",
      badgeClass: "bg-green-100 dark:bg-green-900/30 text-green-600",
      direction: "left",
    },
    {
      number: "2",
      badge: "TEST",
      title: "Run Some Test Calls",
      description:
        "Try out a handful of simulated conversations before switching the agent on, checking tone and accuracy along the way.",
      tags: ["Simulated Calls", "Check the Tone", "Confirm Accuracy"],
      icon: MessageSquare,
      gradient: "from-rose-500 to-pink-600",
      badgeClass: "bg-rose-100 dark:bg-rose-900/30 text-rose-600",
      direction: "right",
    },
    {
      number: "3",
      badge: "GO LIVE",
      title: "Put It Live",
      description:
        "Connect your existing number or use a new one. Callacy handles phone calls, website chat, and text messages.",
      tags: ["Keep Your Number", "Website Chat", "Text Messages"],
      icon: Zap,
      gradient: "from-orange-500 to-amber-600",
      badgeClass: "bg-orange-100 dark:bg-orange-900/30 text-orange-600",
      direction: "left",
    },
    {
      number: "4",
      badge: "SCALE",
      title: "Watch It Scale",
      description:
        "Take on thousands of calls at once without hiring more staff. Review outcomes and fine-tune the flow as your business grows.",
      tags: ["Thousands at Once", "Review Outcomes", "Fine-Tune Anytime"],
      icon: Globe,
      gradient: "from-emerald-500 to-green-600",
      badgeClass: "bg-green-100 dark:bg-green-900/30 text-green-600",
      direction: "right",
    },
  ],

  stats: [
    {
      value: "99.9%",
      label: "Reliability",
    },
    {
      value: "<1s",
      label: "Response Time",
    },
    {
      value: "10M+",
      label: "Calls Answered",
    },
    {
      value: "12x",
      label: "Return on Investment",
    },
  ],
};
