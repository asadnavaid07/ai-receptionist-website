import {
  Stethoscope,
  Building2,
  Wrench,
  Scale,
  GraduationCap,
  Car,
} from "lucide-react";

export const industriesSectionData = {
  eyebrow: "TUNED TO HOW YOUR INDUSTRY TALKS ON THE PHONE",

  heading: "Built Around the Way",
  headingHighlight: "New Zealand Industries Take Calls",

  description:
    "A caller ringing about a leaking pipe doesn't sound anything like one calling to book a check-up. Callacy adjusts its tone, urgency, and next steps to match, so every caller feels like they're speaking to someone who gets it.",

  primaryIndustries: [
    {
      icon: Stethoscope,
      title: "Healthcare",
      subtitle: "Patient Care",
      href: "/industries/healthcare",
      description:
        "Patients booking appointments, rescheduling, or asking about referrals get the same attentive handling your front desk gives, minus the wait.",
      color: "rose",
      features: [
        "Appointment Booking",
        "Rescheduling",
        "Referral Questions",
        "Patient Screening",
      ],
    },
    {
      icon: Building2,
      title: "Real Estate",
      subtitle: "Property Teams",
      href: "/industries/real-estate",
      description:
        "From rental inquiries to open home sign-ups, Callacy qualifies leads and gets the details to your agents before the call has even ended.",
      color: "amber",
      features: [
        "Lead Qualification",
        "Open Home Registration",
        "Rental Inquiries",
        "Agent Briefs",
      ],
    },
    {
      icon: Wrench,
      title: "Trades and Home Services",
      subtitle: "On the Tools",
      href: "/industries/tradies",
      description:
        "Plumbers, electricians, and builders across the country get every inquiry logged properly, with job type, urgency, and address captured automatically.",
      color: "blue",
      features: [
        "Urgent Job Triage",
        "Job Booking",
        "Job Type Capture",
        "Address Details",
      ],
    },
  ],

  connectingLine:
    "Pick the front desk agent built for your industry and have it configured around your New Zealand business within hours. Each flow is designed around how real customers call, book, ask questions, and follow up.",

  industries: [
    {
      name: "Healthcare Agent",
      href: "/industries/healthcare",
      icon: Stethoscope,
      description:
        "Appointment booking, rescheduling, and referral questions",
      color: "from-rose-500 to-rose-600",
    },
    {
      name: "Real Estate Agent",
      href: "/industries/real-estate",
      icon: Building2,
      description:
        "Rental inquiries, open home sign-ups, and lead qualification",
      color: "from-amber-500 to-orange-500",
    },
    {
      name: "Trades Agent",
      href: "/industries/tradies",
      icon: Wrench,
      description:
        "Urgent job triage, job booking, and address capture",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Legal Agent",
      href: "/industries/law-firm",
      icon: Scale,
      description:
        "New client intake, consultation bookings, and matter updates",
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Education Agent",
      href: "/industries/education",
      icon: GraduationCap,
      description:
        "Enrolment enquiries, course questions, and booking calls",
      color: "from-emerald-500 to-emerald-600",
    },
    {
      name: "Auto Repair Agent",
      href: "/industries/automotive",
      icon: Car,
      description:
        "Repair bookings, parts availability checks, and service enquiries",
      color: "from-yellow-500 to-orange-500",
    },
  ],
};
