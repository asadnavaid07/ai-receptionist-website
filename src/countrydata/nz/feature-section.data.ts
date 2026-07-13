import {
  UserMinus,
  TrendingUp,
  Frown,
  CalendarCheck,
  Moon,
  AlertTriangle,
  Headphones,
  PhoneMissed,
  Shield,
} from "lucide-react";

export const featuresSectionData = {
  badgeText: "BEYOND JUST PICKING UP",

  headingOne: "A Call Isn't Finished",
  headingOneHighlight: "Until Something Happens Next",

  description:
    "Standard call systems stop working the moment the line goes quiet. Callacy doesn't. It understands what the caller is asking for and carries out the next step itself, locking in a booking, logging a job, or escalating something that needs a human straight away.",

  actionIntroText: "ON EVERY CALL, CALLACY CAN:",

  actionItems: [
    {
      icon: UserMinus,
      trigger: "A Customer Sounds Ready to Leave",
      action:
        "Callacy picks up on cues that someone's thinking of switching and flags the account so your team can step in before it's too late.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: TrendingUp,
      trigger: "The Call Could Turn Into a Big Job",
      action:
        "When a caller's language suggests a larger opportunity, Callacy flags it for priority follow-up rather than letting it blend into the pile.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Frown,
      trigger: "The Caller Is Clearly Annoyed",
      action:
        "Callacy stays level-headed, works to calm things down where it can, and hands off to a real person the moment it's needed.",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: CalendarCheck,
      trigger: "Someone Wants to Lock in a Time",
      action:
        "The booking goes straight into your calendar during the call itself, no chasing it up afterward by text or email.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Moon,
      trigger: "The Phone Rings When Nobody's There",
      action:
        "Evenings, weekends, public holidays, Callacy is still on the line and still getting the job done.",
      color: "from-slate-500 to-slate-700",
    },
    {
      icon: AlertTriangle,
      trigger: "A Fault or Complaint Comes Through",
      action:
        "Details are captured accurately and sent to the right person immediately, not buried in a voicemail inbox.",
      color: "from-red-500 to-rose-500",
    },
  ],

  reinforcementText:
    "This isn't just a smarter phone tree sitting at your business number. It listens, decides, and acts on every single call.",

  reinforcementHeading: "Callacy runs as a",
  reinforcementHighlight: "self-directed voice operations engine.",

  capabilityItems: [
    {
      href: "/solutions/ai-phone-answering",
      icon: Headphones,
      title: "Automated Call Handling",
      description:
        "Set the rules once, and every call follows them; bookings, quotes, and follow-up messages happen without anyone lifting a finger.",
      iconColor: "from-blue-500 to-cyan-500",
    },
    {
      href: "/missed-call-automation",
      icon: PhoneMissed,
      title: "Missed Call Follow-Up",
      description:
        "Nothing goes cold. If a call is missed, Callacy reaches back out by call or text before the customer has a chance to ring someone else.",
      iconColor: "from-purple-500 to-violet-500",
    },
    {
      href: "/white-label-ai-calling",
      icon: Shield,
      title: "Your Brand, Callacy's Engine",
      description:
        "Offer your own branded front desk service to clients under your own name. Built for agencies and resellers operating across New Zealand.",
      iconColor: "from-red-700 to-red-800",
    },
  ],
};
