import {
  AlertTriangle,
  TrendingUp,
  BellRing,
  Calendar,
  Headphones,
  Ticket,
  GitBranch,
  Shield,
} from "lucide-react";

export const featuresSectionData = {
  badgeText: "What Happens After Callacy Answers",

  headingOne: "Every Call Gets Acted On.",
  headingOneHighlight: "Not Just Logged.",

  description:
    "Most phone systems stop being useful the moment the call ends. Callacy doesn't. It listens to what's actually said: the words, the urgency in someone's voice, what they're really asking for, and does something about it while the caller's still on the line, not three hours later when someone finally checks the voicemail.",

  actionIntroText: "WHEN A CALLER RINGS, CALLACY CAN:",

  actionItems: [
    {
      icon: AlertTriangle,
      trigger: "Picks Up on a Customer Thinking of Leaving",
      action:
        "The right person on your team gets a heads-up before the call's even finished, so you've got a chance to save the booking.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: TrendingUp,
      trigger: "Spots a Genuinely Hot Lead",
      action:
        "Your sales team gets pinged instantly, while the caller's still warm enough to convert.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: BellRing,
      trigger: "Recognizes When Someone's Getting Frustrated",
      action:
        "The call gets handed to a human, with full context already passed across. No 'sorry, can you explain that again from the start.'",
      color: "from-red-500 to-rose-500",
    },
    {
      icon: Calendar,
      trigger: "Books the Appointment There and Then",
      action:
        "Straight into your calendar, confirmed, no back-and-forth over email.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Headphones,
      trigger: "Steps In When Nobody's Free to Answer",
      action:
        "Out of hours, on a job, on lunch, it doesn't matter. Calls still get handled properly.",
      color: "from-slate-500 to-slate-700",
    },
    {
      icon: Ticket,
      trigger: "Logs a Problem and Routes It Properly",
      action:
        "Details get recorded accurately and sent to the right inbox or channel automatically, not scribbled on a Post-it.",
      color: "from-purple-500 to-violet-500",
    },
  ],

  reinforcementText:
    "This isn't a phone menu with a chatbot bolted on. It's a voice engine that runs your call workflow from start to finish.",

  reinforcementHeading: "Callacy is a",
  reinforcementHighlight: "self-running voice workflow engine.",

  capabilityItems: [
    {
      href: "/voice-workflow-automation",
      icon: GitBranch,
      title: "Voice Workflow Automation",
      description:
        "Every call triggers the next step on its own. Bookings, tickets, and alerts get sorted the moment intent is clear.",
      iconColor: "from-red-700 to-red-800",
    },
    {
      href: "/missed-call-automation",
      icon: Headphones,
      title: "Missed Call Cover",
      description:
        "When your team's unreachable, your AI receptionist takes over: weekends, evenings, lunch breaks, all of it.",
      iconColor: "from-purple-500 to-violet-500",
    },
    {
      href: "/white-label-ai-calling",
      icon: Shield,
      title: "White-Label Calling",
      description:
        "Want to launch this under your own brand? Build on top of Callacy and resell it as your own platform.",
      iconColor: "from-blue-500 to-cyan-500",
    },
  ],
};