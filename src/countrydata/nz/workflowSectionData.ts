import { MessageSquare, Brain, Clock, Phone } from "lucide-react";

export const workflowSectionData = {
  hero: {
    eyebrow: "NO MENUS, NO SETTINGS, JUST INSTRUCTIONS",
    heading: "Tell Callacy What You Need.",
    headingHighlight: "It Does the Building.",
    description:
      "There's no flowchart to drag around and no dashboard to learn. Write out how you want calls handled, the same way you'd brief a new team member, and Callacy turns that into a working call flow in minutes.",
    stats: [
      {
        value: "Zero",
        label: "Technical Setup",
      },
      {
        value: "Under a Minute",
        label: "Ready to Go Live",
      },
    ],
    ctaText: "Set Up My First Flow, Free",
    ctaHref: "https://app.callacy.com/signup",
    instruction:
      "Each Monday at 9am, ring back everyone from last week's leads who hasn't booked in. If they've already booked elsewhere, thank them and offer a quote for next time. If not, offer an open slot and text through a confirmation.",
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
        desc: "Last week's leads with no booking",
        color: "text-violet-400",
      },
      {
        icon: "📞",
        step: "Call",
        desc: "Outbound call, re-engagement",
        color: "text-amber-400",
      },
      {
        icon: "📅",
        step: "Book",
        desc: "If interested, offer an open slot",
        color: "text-emerald-400",
      },
      {
        icon: "💬",
        step: "SMS",
        desc: "Text through a confirmation",
        color: "text-pink-400",
      },
    ],
  },

  howItWorks: {
    eyebrow: "FROM IDEA TO A LIVE AGENT",
    heading: "Four Steps From Idea to",
    headingHighlight: "a Working Agent",
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Explain It Your Way",
        desc:
          "Describe the call flow you want in your own words. No coding, no technical background needed.",
        tags: [
          "Plain-language setup",
          "No coding required",
          "Briefed like a teammate",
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
        title: "Callacy Draws Up the Flow",
        desc:
          "Your instructions get turned into a clear, reviewable call flow before anything goes live.",
        tags: ["Reviewable flow", "Nothing hidden", "Approve before live"],
        gradient: "from-violet-500 to-purple-600",
        shadow: "shadow-violet-500/30",
        glow: "group-hover:shadow-violet-500/20",
        label:
          "bg-violet-50 dark:bg-violet-950/40 border-violet-200/80 dark:border-violet-800/50",
        tagColor: "text-violet-600 dark:text-violet-400",
      },
      {
        step: "03",
        icon: Clock,
        title: "It Runs Itself From Here",
        desc:
          "Once you approve it, the agent operates on its own schedule with no ongoing supervision required.",
        tags: ["Runs on schedule", "No supervision", "Hands-off"],
        gradient: "from-amber-500 to-orange-500",
        shadow: "shadow-amber-500/30",
        glow: "group-hover:shadow-amber-500/20",
        label:
          "bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/50",
        tagColor: "text-amber-600 dark:text-amber-400",
      },
      {
        step: "04",
        icon: Phone,
        title: "Calls Start Coming In",
        desc:
          "Your agent goes live, updating your calendar and automatically sending follow-ups as real calls come in.",
        tags: ["Live agent", "Calendar updates", "Automatic follow-ups"],
        gradient: "from-emerald-500 to-teal-500",
        shadow: "shadow-emerald-500/30",
        glow: "group-hover:shadow-emerald-500/20",
        label:
          "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/80 dark:border-emerald-800/50",
        tagColor: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    capabilityTags: [
      "Genuine Outbound Calls",
      "Repeating Schedules",
      "Calendar Sync",
      "Automated Follow-Ups",
      "Lead Scoring",
      "CRM Connections",
      "Call Transcripts",
      "Broad Toolset",
    ],
  },
};
