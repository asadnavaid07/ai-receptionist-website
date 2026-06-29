import {
  Stethoscope,
  Building2,
  Scale,
  Wrench,
  BadgeDollarSign,
  Car,
} from "lucide-react";

export const industriesSectionData = {
  eyebrow: "BUILT FOR THE BUSINESSES CANADIANS RELY ON",

  heading: "The Industries That Rely on Callacy",
  headingHighlight: "Across Canada Every Single Day",

  description:
    "From a solo GP clinic in Kelowna to a growing real estate office in the GTA, Callacy gives your front desk the capacity to handle every call without adding a single person to your payroll.",

  primaryIndustries: [
    {
      icon: Stethoscope,
      title: "Medical and Healthcare",
      subtitle: "Patient Care",
      href: "/industries/healthcare",
      description:
        "Patient scheduling, prescription refill calls, insurance questions, and referral bookings. Your front desk handles the call volume so your clinical staff can focus entirely on patient care.",
      color: "rose",
      features: [
        "Patient Scheduling",
        "Prescription Refill Calls",
        "Insurance Questions",
        "Referral Bookings",
      ],
    },
    {
      icon: Building2,
      title: "Real Estate",
      subtitle: "Property Teams",
      href: "/industries/real-estate",
      description:
        "Property enquiries, viewing requests, and buyer qualification calls. Your front desk manages the first conversation so your agents arrive at every showing already briefed and ready.",
      color: "amber",
      features: [
        "Property Enquiries",
        "Viewing Requests",
        "Buyer Qualification",
        "Agent Call Briefs",
      ],
    },
    {
      icon: Scale,
      title: "Legal Practices",
      subtitle: "Law Firms",
      href: "/industries/law-firm",
      description:
        "New client intake, consultation bookings, and matter status calls. Callacy handles the front of house so your legal team spends their hours on case work rather than call management.",
      color: "blue",
      features: [
        "New Client Intake",
        "Consultation Bookings",
        "Matter Status Calls",
        "Front-of-House Support",
      ],
    },
  ],

  connectingLine:
    "Pick the front desk agent built for your industry and have it configured around your Canadian business within hours. Each flow is designed around how real customers call, book, ask questions, and follow up.",

  industries: [
    {
      name: "Medical and Healthcare",
      href: "/industries/healthcare",
      icon: Stethoscope,
      description:
        "Patient scheduling, prescription refill calls, insurance questions, and referral bookings",
      color: "from-rose-500 to-rose-600",
    },
    {
      name: "Real Estate",
      href: "/industries/real-estate",
      icon: Building2,
      description:
        "Property enquiries, viewing requests, and buyer qualification calls",
      color: "from-amber-500 to-orange-500",
    },
    {
      name: "Legal Practices",
      href: "/industries/law-firm",
      icon: Scale,
      description:
        "New client intake, consultation bookings, and matter status calls",
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Trades and Home Services",
      href: "/industries/home-services",
      icon: Wrench,
      description:
        "Job details captured, urgent calls answered, and bookings secured on the spot",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Mortgage and Finance",
      href: "/industries/finance",
      icon: BadgeDollarSign,
      description:
        "First contact calls, product enquiries, and client qualification",
      color: "from-emerald-500 to-emerald-600",
    },
    {
      name: "Automotive Services",
      href: "/industries/automotive",
      icon: Car,
      description:
        "Repair bookings, parts availability checks, and service enquiries",
      color: "from-yellow-500 to-orange-500",
    },
  ],
};