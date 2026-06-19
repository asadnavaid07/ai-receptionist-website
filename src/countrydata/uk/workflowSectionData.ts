import { MessageSquare, Brain, Clock, Phone } from "lucide-react";

export const workflowSectionData = {
  hero: {
    eyebrow: "Plain-English Workflow Builder",
    heading: "Just Tell It What You Want.",
    headingHighlight: "Callacy Builds the Workflow.",
    description:
      "Explain it the way you'd explain it to a new starter on their first morning, over a coffee. Callacy reads your instructions, extracts every step and condition, and turns them into a working automation in under a minute. No flowcharts, no developer, no back-and-forth with a support team.",
    stats: [
      {
        value: "100%",
        label: "No code required",
      },
      {
        value: "Under 60 seconds",
        label: "From instruction to live workflow",
      },
    ],
    ctaText: "Build Your First Workflow, Free",
    ctaHref: "https://app.callacy.com/signup",
    instruction:
      "Every Monday at 9am, call every lead from last week who hasn't booked in. Mention our current offer, and if they're interested, get them booked straight into the diary. If nobody picks up, send a follow-up text two hours later.",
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
    eyebrow: "How It Works",
    heading: "From Idea to Autopilot in",
    headingHighlight: "4 Steps",
    steps: [
      {
        step: "01",
        icon: MessageSquare,
        title: "Describe in Plain English",
        desc:
          "Write your workflow the way you'd explain it to a colleague. No technical jargon, no diagrams, just say what you want to happen, and when.",
        tags: [
          "Plain-English input",
          "No diagrams needed",
          "No technical knowledge",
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
        title: "Callacy Builds the Plan",
        desc:
          "The system reads your instruction, pulls out every task, timing detail, and condition, and turns it into a structured automation in seconds.",
        tags: ["Task extraction", "Condition logic", "Structured output"],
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
        title: "It Schedules and Runs Itself",
        desc:
          "One-off or recurring, daily or weekly, on a fixed date, whatever suits how you work. It runs on UK time and is automatically adjusted to your business hours.",
        tags: ["Flexible scheduling", "UK timezone aware", "Runs unattended"],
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
        title: "Real Calls, Real Outcomes",
        desc:
          "Your agent makes actual outbound calls, locks in bookings, sends follow-ups, and keeps your records current. You stay hands-off the whole way through.",
        tags: ["Genuine outbound calls", "Calendar booking", "Records kept current"],
        gradient: "from-emerald-500 to-teal-500",
        shadow: "shadow-emerald-500/30",
        glow: "group-hover:shadow-emerald-500/20",
        label:
          "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/80 dark:border-emerald-800/50",
        tagColor: "text-emerald-600 dark:text-emerald-400",
      },
    ],
    capabilityTags: [
      "Real Outbound Calls",
      "Recurring Schedules",
      "Calendar Booking",
      "Follow-Up Messaging",
      "Lead Filtering",
      "CRM Sync",
      "Multi-Step Logic",
      "UK Timezone Aware",
      "No Code Required",
      "Builds in Under 60 Seconds",
    ],
  },
};