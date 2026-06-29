import { Sparkles, MessageSquare, Zap, Globe } from "lucide-react";

export const productionSectionData = {
  eyebrow: "FROM YOUR FIRST CALL TO FULL OPERATION",

  heading: "From Signup to",
  headingHighlight: "Running at Full Speed",

  description:
    "Callacy takes you from first setup to a fully running front desk operation without technical work, complex configuration, or a long implementation process. Configure your business, dial in the caller experience, connect your tools, and start handling calls at scale.",

  steps: [
    {
      number: "1",
      badge: "SETUP",
      title: "Configure Your Front Desk",
      description:
        "Tell Callacy your services, hours, booking preferences, and how you want callers treated. It builds a complete front desk operation around everything you share, with no technical setup required.",
      tags: ["Google Calendar", "Booking Platform", "Existing CRM Tools"],
      icon: Sparkles,
      gradient: "from-red-700 to-red-800",
      badgeClass: "bg-green-100 dark:bg-green-900/30 text-green-600",
      direction: "left",
    },
    {
      number: "2",
      badge: "CUSTOM",
      title: "Dial In the Experience",
      description:
        "Decide exactly how your front desk sounds and communicates. Match your brand tone precisely so every caller gets the same professional, consistent experience regardless of when they call.",
      tags: ["Brand Voice", "Custom Tone", "Consistent Caller Experience"],
      icon: MessageSquare,
      gradient: "from-rose-500 to-pink-600",
      badgeClass: "bg-rose-100 dark:bg-rose-900/30 text-rose-600",
      direction: "right",
    },
    {
      number: "3",
      badge: "GO LIVE",
      title: "Connect and Go Live",
      description:
        "Callacy plugs into your inbound and outbound call flow and connects with the tools your business already relies on. One afternoon of setup covers your entire front office operation.",
      tags: ["Inbound Calls", "Outbound Calls", "Tool Integrations"],
      icon: Zap,
      gradient: "from-orange-500 to-amber-600",
      badgeClass: "bg-orange-100 dark:bg-orange-900/30 text-orange-600",
      direction: "left",
    },
    {
      number: "4",
      badge: "SCALE",
      title: "Track, Improve, and Grow",
      description:
        "Your dashboard shows every handled call, every booking made, every lead captured, and every transfer completed. Use that data to improve and scale as your business expands.",
      tags: ["Call Dashboard", "Booking Tracking", "Lead Insights"],
      icon: Globe,
      gradient: "from-emerald-500 to-green-600",
      badgeClass: "bg-green-100 dark:bg-green-900/30 text-green-600",
      direction: "right",
    },
  ],

  stats: [
    {
      value: "99.9%",
      label: "Uptime",
    },
    {
      value: "+1s",
      label: "Response Time",
    },
    {
      value: "10M+",
      label: "Calls Handled",
    },
    {
      value: "3.2x",
      label: "Average ROI",
    },
  ],
};