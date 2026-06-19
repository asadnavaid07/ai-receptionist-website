import { Sparkles, MessageSquare, Zap, Globe } from "lucide-react";

export const productionSectionData = {
  eyebrow: "Live in Under 10 Minutes",

  heading: "From Idea to",
  headingHighlight: "Production",

  description:
    "No IT department, no setup calls, no waiting around for an engineer. Four steps and your AI receptionist is live on your actual business line, whether you're running a two-person operation or fielding thousands of calls a month.",

  steps: [
    {
      number: "1",
      badge: "5 MIN",
      title: "Build Your Agent",
      description:
        "Choose an industry template or start from a blank canvas. Write your instructions in plain English, pick a voice that suits your brand, and tune the personality until it actually sounds like you. Done before the kettle's boiled.",
      tags: ["Industry Templates", "Custom Prompts", "Voice Selection"],
      icon: Sparkles,
      gradient: "from-red-700 to-red-800",
      badgeClass:
        "bg-green-100 dark:bg-green-900/30 text-green-600",
      direction: "left",
    },
    {
      number: "2",
      badge: "INSTANT",
      title: "Test the Conversations",
      description:
        "Have a proper conversation with your agent before any customer does. Run through 30+ edge cases automatically, listen to the voice, check the responses, and move forward only when it sounds exactly right.",
      tags: ["Live Preview", "Edge Case Testing", "Voice Samples"],
      icon: MessageSquare,
      gradient: "from-rose-500 to-pink-600",
      badgeClass:
        "bg-rose-100 dark:bg-rose-900/30 text-rose-600",
      direction: "right",
    },
    {
      number: "3",
      badge: "1 CLICK",
      title: "Deploy Everywhere",
      description:
        "Your agent goes live on your phone line, your website, and your API connections, all at once. Keep your existing landline number, or use one of the free numbers included in your plan.",
      tags: ["Phone Calls", "Web Widget", "SMS & API"],
      icon: Zap,
      gradient: "from-orange-500 to-amber-600",
      badgeClass:
        "bg-orange-100 dark:bg-orange-900/30 text-orange-600",
      direction: "left",
    },
    {
      number: "4",
      badge: "UNLIMITED",
      title: "Scale & Monitor",
      description:
        "Handle 10,000 concurrent calls without touching a single setting. Watch sentiment scores, call outcomes, and workflow completions in real time. The dashboard tells you what's working and where to improve.",
      tags: ["Live Dashboard", "Call Analytics", "Auto-Optimisation"],
      icon: Globe,
      gradient: "from-emerald-500 to-green-600",
      badgeClass:
        "bg-green-100 dark:bg-green-900/30 text-green-600",
      direction: "right",
    },
  ],

  stats: [
    {
      value: "99.9%",
      label: "Uptime SLA",
    },
    {
      value: "<1s",
      label: "Response Time",
    },
    {
      value: "10M+",
      label: "Calls Handled",
    },
    {
      value: "12x",
      label: "Average ROI Improvement",
    },
  ],
};