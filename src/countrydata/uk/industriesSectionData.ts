import {
  Stethoscope,
  Building2,
  Scale,
  GraduationCap,
  UtensilsCrossed,
  Car,
  Wrench,
  Shield,
  Smile,
  Wind,
  Droplets,
  Zap,
  Home,
  Lock,
  Sparkles,
} from "lucide-react";

export const industriesSectionData = {
  eyebrow: "Built Around Your Industry",

  heading: "Built for the Way Your Industry",
  headingHighlight: "Actually Takes Calls",

  description:
    "A patient ringing about a repeat prescription isn't having the same conversation as a homeowner with a burst pipe at midnight. Callacy knows the difference. The voice, tools, workflows, and integrations are all configured around how your specific industry actually runs its front desk.",

  primaryIndustries: [
    {
      icon: Stethoscope,
      title: "Healthcare",
      subtitle: "Patient Experience",
      href: "/industries/healthcare",
      description:
        "Appointment scheduling, intake triage, prescription refill routing, out-of-hours cover and UK GDPR-compliant call logging. Your front desk focuses on the patient standing in front of them while Callacy handles the rest.",
      color: "rose",
      features: [
        "Intelligent Scheduling",
        "Patient Intake Triage",
        "Prescription Refills",
        "GDPR-Compliant Logging",
      ],
    },
    {
      icon: Building2,
      title: "Property & Estate Agents",
      subtitle: "Property Management",
      href: "/industries/estate-agent",
      description:
        "Qualifies every buyer and seller lead from the first ring, books viewings automatically, logs maintenance requests, and keeps everything in sync across your portfolio. No lead sits unanswered while your agents are out on viewings.",
      color: "amber",
      features: [
        "Lead Pre-Qualification",
        "Automated Viewing Bookings",
        "Maintenance Requests",
        "Multi-Branch Sync",
      ],
    },
    {
      icon: Scale,
      title: "Legal",
      subtitle: "Law Firms & Solicitors",
      href: "/industries/law-firm",
      description:
        "Captures every potential client call, runs structured intake, books consultations, flags conflict checks, and routes urgent matters to the right person, with a full, accurate record of the conversation kept throughout.",
      color: "blue",
      features: [
        "Client Intake",
        "Consultation Booking",
        "Conflict Checks",
        "Full Call Logging",
      ],
    },
  ],

  connectingLine:
    "Pick the agent built for your business and have it customized within minutes. Each one comes pre-trained on how your industry actually talks to customers, or build your own from scratch with Custom Agents.",

  industries: [
    {
      name: "Healthcare Agent",
      href: "/industries/healthcare",
      icon: Stethoscope,
      description: "Patient scheduling, intake triage, prescription refills",
      color: "from-rose-500 to-rose-600",
    },
    {
      name: "Dental Agent",
      href: "/industries/dental",
      icon: Smile,
      description: "New patient bookings, appointment reminders, insurance queries",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      name: "Law Firm Agent",
      href: "/industries/law-firm",
      icon: Scale,
      description: "Client intake, consultation scheduling, case updates",
      color: "from-red-500 to-red-600",
    },
    {
      name: "Estate Agent",
      href: "/industries/estate-agent",
      icon: Building2,
      description: "Lead qualification, viewing bookings, property inquiries",
      color: "from-amber-500 to-orange-500",
    },
    {
      name: "Heating & Cooling Agent",
      href: "/industries/heating-cooling",
      icon: Wind,
      description: "Service scheduling, emergency call-outs, follow-ups",
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Plumbing Agent",
      href: "/industries/plumbing",
      icon: Droplets,
      description: "Emergency call handling, job booking, technician dispatch",
      color: "from-sky-500 to-blue-600",
    },
    {
      name: "Education Agent",
      href: "/industries/education",
      icon: GraduationCap,
      description: "Enrolment inquiries, class scheduling, parent communications",
      color: "from-emerald-500 to-emerald-600",
    },
    {
      name: "Electricians Agent",
      href: "/industries/electrician",
      icon: Zap,
      description: "Service requests, quotes, job scheduling",
      color: "from-yellow-500 to-amber-500",
    },
    {
      name: "Roofing Agent",
      href: "/industries/roofing",
      icon: Home,
      description: "Inspection requests, quote follow-ups, storm response",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Locksmith Agent",
      href: "/industries/locksmith",
      icon: Lock,
      description: "Emergency lockout response, key duplication, coverage areas",
      color: "from-slate-500 to-slate-600",
    },
    {
      name: "Garage & Auto Repair Agent",
      href: "/industries/automotive",
      icon: Car,
      description: "Service bookings, MOT reminders, parts inquiries",
      color: "from-yellow-500 to-orange-500",
    },
    {
      name: "Insurance Agent",
      href: "/industries/insurance",
      icon: Shield,
      description: "Policy inquiries, claims routing, lead follow-ups",
      color: "from-teal-500 to-teal-600",
    },
    {
      name: "Salons & Spa Agent",
      href: "/industries/salon-and-spa",
      icon: Sparkles,
      description: "Appointment booking, availability checks, rebooking calls",
      color: "from-pink-500 to-pink-600",
    },
    {
      name: "Restaurants Agent",
      href: "/industries/restaurants",
      icon: UtensilsCrossed,
      description: "Table reservations, menu inquiries, waitlist handling",
      color: "from-red-500 to-rose-600",
    },
  ],
};