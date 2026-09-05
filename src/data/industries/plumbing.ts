import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const plumbingConfig: IndustryConfig = {
  seo: {
    title: "24/7 AI Phone Answering Service for Plumbers | Callacy",
    description:
      "Every plumbing call answered 24/7, job details captured, and booking confirmations sent via SMS instantly. No missed calls, no lost jobs.",
    canonical: "https://callacy.com/industries/plumbing",
    service: { name: "Plumbing", ratingValue: "4.8", reviewCount: "412" },
  },
  badge: "Callacy AI receptionist for plumbers",
  h1: { lead: "Turn burst pipes into", accent: "booked", tail: "jobs" },
  heroBody:
    "When you are under a sink or on a callout, your AI receptionist answers the phone, tells a burst pipe from a dripping tap, captures the address and the fault, and books the job. You get qualified work, not voicemails.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "Water is going somewhere it should not, and the customer is watching it happen. They will not leave a voicemail and wait for a callback. They dial the next plumber in the search results, and by the time you are off the current job the emergency is already booked with whoever answered live.",
    punch: "Every missed call is a job that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even when you are under a sink" },
    { stat: "Every call", label: "screened for a burst pipe or an active leak" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/plumberagent-900.webp",
    srcSet: "/industries/plumberagent-480.webp 480w, /industries/plumberagent-900.webp 900w",
    alt: "Plumber on a service call",
  },
  callTypes: [
    {
      title: "Burst pipes and active leaks, day or night",
      body:
        "An emergency leak call treated like a routine quote request costs the customer a floor and costs you the job. Callacy screens every caller for urgency the moment they ring, captures the fault and the location, and flags true emergencies to you instantly so the high-value work never slips to the next plumber.",
      tag: "Voice · Emergency",
      caller: "There is water coming through the kitchen ceiling and I cannot find where it is coming from.",
      agent: "That sounds urgent, let us get someone to you. Do you know where your stop tap is? I am flagging this now and sending a plumber your way.",
      outcome: "Emergency flagged to owner",
      detail: "Active leak · ceiling · SMS + call sent",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Pipes do not fail during business hours. Without 24/7 cover those calls go to voicemail and your competitor picks up instead. Callacy answers every one, sorts urgent from routine, and books the work while you sleep.",
      tag: "Voice · 10:40 PM",
      caller: "The hot water has gone. Can someone come out tomorrow?",
      agent: "You have reached Rivera Plumbing. We are closed, but I can still help. Is this an emergency or can it wait for morning?",
      outcome: "Booking link texted",
      detail: "Routine · first slot 7:30 AM tomorrow",
    },
    {
      title: "Fault details and access captured",
      body:
        "The AI collects the fault, the property type, the access details and the location without ever sounding scripted, so you know what you are walking into and which parts to load before you leave.",
      tag: "Voice · Intake",
      caller: "It is a mixer tap in the upstairs bathroom, it has been dripping for a week and now it will not shut off.",
      agent: "Got it, a mixer tap upstairs that will not shut off. Let me take the address and book you a repair visit.",
      outcome: "Job details captured",
      detail: "Mixer tap · upstairs bathroom · repair booked",
    },
    {
      title: "Booking straight into your calendar",
      body:
        "Callers book directly into your calendar during the call. No callbacks, no double bookings, and nobody re-typing a job into the system after the fact.",
      tag: "Voice · Booking",
      caller: "Do you have anything Friday morning for a bathroom quote?",
      agent: "I have Friday at 9:00 AM open. I will put you down and text you a confirmation right now.",
      outcome: "Appointment booked",
      detail: "Fri 9:00 AM · bathroom quote · confirmation sent",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for a burst pipe or an active leak" },
    { stat: "End-to-end", label: "from the first ring to a booked job in your calendar" },
    { stat: "Zero", label: "callers sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why plumbers switch",
    heading: "Emergency work without an office to answer the phone",
    body:
      "Most plumbing businesses do not have a front desk. Callacy takes every call at once, so a burst-pipe weekend does not depend on whoever is free to pick up.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Callers sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the calendar you already run, texts the caller a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["ServiceTitan", "Housecall Pro", "Jobber", "Google Calendar", "HubSpot", "Zapier"],

  faqs: [
    { question: "Can this book appointments directly into our system?", answer: "Yes. Your AI answering service for plumbers connects directly with your scheduling platform. Callers can book, reschedule, or cancel in real time, and everything syncs to your calendar automatically with no manual entry needed." },
    { question: "How are urgent calls handled?", answer: "Your AI receptionist for plumbing is trained to recognise urgent language and high-risk situations. When an emergency is detected, it immediately escalates to your on-call technician via call or text rather than taking a message and waiting." },
    { question: "Is customer information kept secure?", answer: "All call data is encrypted in transit and at rest. We comply with relevant data protection standards, and you retain full ownership of every transcript and booking record. No third-party sharing without your consent." },
    { question: "How does it handle after-hours calls?", answer: "After-hours is where an AI voice receptionist for plumbers earns its keep most. It answers, handles bookings and FAQs, and escalates genuine emergencies — so callers always get a response, never a voicemail." },
    { question: "Can calls be routed to specific staff members?", answer: "Yes. You define the routing rules. Calls can go to specific technicians by zone, job type, or time of day. Your virtual assistant for plumber contractors follows your rules, and you can update them anytime." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing emergency jobs to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["AI receptionist", "/solutions/ai-receptionist"],
    ["Smart scheduling", "/solutions/smart-scheduling"],
    ["HVAC", "/industries/hvac"],
    ["Electrician", "/industries/electrician"],
    ["Pricing", "/pricing"],
  ],
};
