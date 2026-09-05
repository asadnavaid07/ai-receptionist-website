import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const electricianConfig: IndustryConfig = {
  seo: {
    title: "AI Phone Agent for Electricians | Callacy",
    description:
      "Incoming calls handled, job requests qualified, and appointments scheduled for electrical businesses automatically. Focus on the work, not the phone.",
    canonical: "https://callacy.com/industries/electrician",
    service: { name: "Electrician", ratingValue: "4.7", reviewCount: "286" },
  },
  badge: "Callacy AI receptionist for electricians",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "electrical work" },
  heroBody:
    "When your hands are on a board, your AI receptionist answers the call, tells a live-wire hazard from a lighting quote, captures the property and the fault, and books the job. You get qualified work, not voicemails.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "A customer with no power in half the house will not leave a voicemail and wait three hours. They call the next electrician in the search results. By the time you are off the current job and checking messages, the callout is already booked with whoever answered live.",
    punch: "Every missed call is a job that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even with your hands on a board" },
    { stat: "Every call", label: "screened for a hazard or an outage" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/electricianagent-900.webp",
    srcSet: "/industries/electricianagent-480.webp 480w, /industries/electricianagent-900.webp 900w",
    alt: "Electrician on a service call",
  },
  callTypes: [
    {
      title: "Hazards and outages triaged on the call",
      body:
        "A live wire or a burning smell is not a booking, it is an emergency. Callacy screens every caller for safety language the moment they ring, captures the property and the fault, and alerts you instantly so nothing dangerous sits in a message queue.",
      tag: "Voice · Emergency",
      caller: "There is a burning smell coming from the fuse box and the lights keep flickering.",
      agent: "That needs looking at straight away. Please do not touch the board. I am flagging this as urgent and getting an electrician to you now.",
      outcome: "Emergency flagged to owner",
      detail: "Burning smell · consumer unit · SMS + call sent",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Faults do not wait for business hours. Without 24/7 cover those calls go to voicemail and your competitor picks up instead. Callacy answers every one, sorts urgent from routine, and books the work while you sleep.",
      tag: "Voice · 9:45 PM",
      caller: "Half the sockets upstairs have stopped working. Can someone come tomorrow?",
      agent: "You have reached Vaughn Electrical. We are closed, but I can still help. Is anything sparking or hot to touch, or can this wait for morning?",
      outcome: "Booking link texted",
      detail: "Routine · first slot 8:00 AM tomorrow",
    },
    {
      title: "Job scope captured before you quote",
      body:
        "The AI collects the property type, the age of the installation, the fault and the access details without ever sounding scripted, so you can price the job properly instead of guessing from a two-line message.",
      tag: "Voice · Intake",
      caller: "We are after a few extra sockets in the kitchen and maybe some downlights. It is a 1930s house.",
      agent: "Understood, extra sockets and downlights in a 1930s property. Let me take the address and book an electrician out to quote.",
      outcome: "Job details captured",
      detail: "1930s property · sockets + downlights · quote booked",
    },
    {
      title: "Booking straight into your calendar",
      body:
        "Callers book directly into your calendar during the call. No callbacks, no double bookings, and nobody re-typing a job into the system after the fact.",
      tag: "Voice · Booking",
      caller: "Can someone come Thursday afternoon for an EICR?",
      agent: "I have Thursday at 1:00 PM open. I will put you down and text you a confirmation right now.",
      outcome: "Appointment booked",
      detail: "Thu 1:00 PM · EICR · confirmation sent",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for a hazard or an outage" },
    { stat: "End-to-end", label: "from the first ring to a booked job in your calendar" },
    { stat: "Zero", label: "callers sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why electricians switch",
    heading: "Quoting work without stopping to answer the phone",
    body:
      "Every call taken mid-job costs concentration on work where concentration matters. Callacy answers all of them at once and hands you only what needs you.",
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
    { question: "Can the AI receptionist book appointments directly into my system?", answer: "Yes. It connects with most scheduling tools and books jobs during the call through a simple intake flow. A confirmation is sent to both you and the customer automatically once the slot is locked in." },
    { question: "How are urgent electrical calls handled?", answer: "You configure escalation rules so calls involving live wires, power outages, or safety hazards send an instant SMS alert to your mobile number while the AI keeps the customer informed and calm on the line." },
    { question: "How does it handle after-hours calls?", answer: "The AI receptionist works identically at 2 PM and 2 AM. After-hours calls are answered, qualified, and either scheduled or escalated based on your preferences with no drop in quality or professionalism." },
    { question: "Can calls be routed to specific team members?", answer: "Yes. Routing rules can be set by job type, location, or crew availability so the right person always receives the right call without you needing to manage it manually throughout the day." },
    { question: "Do I need to change my existing business phone number?", answer: "No. You keep your existing number. Customers call the same number they always have and your AI receptionist answers on behalf of your business seamlessly from the very first call." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing callouts to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["AI receptionist", "/solutions/ai-receptionist"],
    ["Smart scheduling", "/solutions/smart-scheduling"],
    ["Plumbing", "/industries/plumbing"],
    ["HVAC", "/industries/hvac"],
    ["Pricing", "/pricing"],
  ],
};
