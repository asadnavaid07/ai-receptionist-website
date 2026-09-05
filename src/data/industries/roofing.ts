import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const roofingConfig: IndustryConfig = {
  seo: {
    title: "AI Answering Service for Roofing Companies | Callacy",
    description:
      "Every roofing inquiry captured via phone and web chat, estimate appointments booked, and follow-ups sent by SMS. Win more jobs without extra staff.",
    canonical: "https://callacy.com/industries/roofing",
    service: { name: "Roofing", ratingValue: "4.7", reviewCount: "251" },
  },
  badge: "Callacy AI receptionist for roofers",
  h1: { lead: "Turn storm calls into", accent: "booked", tail: "inspections" },
  heroBody:
    "When you are on a roof, your AI receptionist answers the call, tells an active leak from a routine quote, captures the property and the damage, and books the inspection. You get qualified work, not voicemails.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "After a storm the phone rings all at once, and every one of those callers is ringing three roofers. Water is already coming through a ceiling. They will not leave a voicemail. By the time you are off the roof and checking messages, the job is booked with whoever answered live.",
    punch: "Every missed call is a job that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even when you are on a roof" },
    { stat: "Every call", label: "screened for an active leak or storm damage" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/roofingagent-900.webp",
    srcSet: "/industries/roofingagent-480.webp 480w, /industries/roofingagent-900.webp 900w",
    alt: "Roofer on a service call",
  },
  callTypes: [
    {
      title: "Storm damage and active leaks triaged first",
      body:
        "An active leak treated like a routine quote request costs the customer a ceiling and costs you the job. Callacy screens every caller for urgency the moment they ring, captures the property and the damage, and flags true emergencies to you instantly.",
      tag: "Voice · Emergency",
      caller: "Half the ridge tiles came off in the wind last night and water is coming into the loft.",
      agent: "That needs someone out quickly. I am flagging this as urgent and getting a roofer to you today. Can I take the address?",
      outcome: "Emergency flagged to owner",
      detail: "Storm damage · active leak · SMS + call sent",
    },
    {
      title: "Storm surges without extra staff",
      body:
        "The week after a storm can triple your call volume overnight, which is exactly when a voicemail box fills up and stops earning. Callacy answers every call at once, sorts urgent from routine, and keeps the queue moving.",
      tag: "Voice · 8:20 PM",
      caller: "We lost a few tiles in the storm. Nothing coming in yet, but I want it looked at.",
      agent: "Understood, no water inside yet. I can book an inspection rather than an emergency callout. Would tomorrow afternoon suit?",
      outcome: "Inspection booked",
      detail: "Routine · tomorrow 2:00 PM · no active leak",
    },
    {
      title: "Property details captured before you quote",
      body:
        "The AI collects the roof type, the property height, the age and the access constraints without ever sounding scripted, so you can price the job and load the right kit instead of guessing from a two-line message.",
      tag: "Voice · Intake",
      caller: "It is a two-storey semi, tiled, probably about forty years old. There is a conservatory at the back.",
      agent: "Got it, two-storey semi, tiled roof, conservatory at the rear. Let me take the address and book an inspection.",
      outcome: "Job details captured",
      detail: "2-storey semi · tiled · rear conservatory",
    },
    {
      title: "Booking straight into your calendar",
      body:
        "Callers book directly into your calendar during the call. No callbacks, no double bookings, and nobody re-typing a job into the system after the fact.",
      tag: "Voice · Booking",
      caller: "Can someone come out next week to quote a full re-roof?",
      agent: "I have Tuesday at 10:00 AM open. I will put you down and text you a confirmation right now.",
      outcome: "Appointment booked",
      detail: "Tue 10:00 AM · re-roof quote · confirmation sent",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for an active leak or storm damage" },
    { stat: "End-to-end", label: "from the first ring to a booked inspection" },
    { stat: "Zero", label: "callers sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why roofers switch",
    heading: "Storm season without hiring a temporary receptionist",
    body:
      "A storm week can triple call volume overnight. Callacy takes every call at once, so the surge does not require hiring and training someone for a fortnight of work.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Callers sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the calendar you already run, texts the caller a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["JobNimbus", "AccuLynx", "Jobber", "Google Calendar", "HubSpot", "Zapier"],

  faqs: [
    { question: "Can Callacy book inspections and estimates directly into our system?", answer: "Yes. Callacy connects with popular roofing and field-service CRMs and calendar tools, scheduling inspections, estimate visits, and consultations straight into your system with no manual entry on your end." },
    { question: "How are urgent storm damage and active leak calls handled?", answer: "AI recognizes an active leak or emergency the moment the call comes in, flags it as high priority, and routes it to your on-call crew right away, so it never sits in voicemail while a roof keeps leaking." },
    { question: "Does it actually understand roofing terms, or just read a script?", answer: "It understands the trade. Callacy follows real conversations about shingles, flashing, tear-offs, insurance claims, and warranties, and responds naturally instead of forcing callers through a rigid menu." },
    { question: "Can calls be routed to specific crews or team members?", answer: "Yes. Calls are sorted by type and urgency. New roof inquiries go to your sales rep, repairs to the service team, and emergencies straight to the on-call crew, all automatically." },
    { question: "Is customer and property information kept secure?", answer: "Yes. Every call and record is protected with enterprise-grade security and encryption, keeping homeowner contact details and property information safe at all times." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing storm work to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["AI receptionist", "/solutions/ai-receptionist"],
    ["Smart scheduling", "/solutions/smart-scheduling"],
    ["HVAC", "/industries/hvac"],
    ["Plumbing", "/industries/plumbing"],
    ["Pricing", "/pricing"],
  ],
};
