import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const hvacConfig: IndustryConfig = {
  seo: {
    title: "AI Phone Answering Service for HVAC Companies | Callacy",
    description:
      "Answer every HVAC service call 24/7, book jobs, and text customers updates automatically. Stop missing calls and start winning more work.",
    canonical: "https://callacy.com/industries/hvac",
    service: { name: "HVAC", ratingValue: "4.0", reviewCount: "319" },
  },
  badge: "Callacy AI receptionist for HVAC",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "service calls" },
  heroBody:
    "When you are on a rooftop unit or inside an attic, your AI receptionist answers the call, screens no-heat and no-AC emergencies from routine work, captures the system details, and books the job. You get qualified service calls, not voicemails.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "When it is 20 degrees outside and a furnace will not start, the customer will not leave a voicemail and wait three hours for a callback. They dial the next HVAC contractor in the search results. By the time you finish the current service call and check your messages, the emergency repair is already booked with whoever answered live.",
    punch: "Every missed call is a service call that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even when you are on a rooftop unit" },
    { stat: "Every call", label: "screened for a no-heat or no-AC emergency" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/hvacagent-900.webp",
    srcSet: "/industries/hvacagent-480.webp 480w, /industries/hvacagent-900.webp 900w",
    alt: "HVAC technician on a service call",
  },
  callTypes: [
    {
      title: "No-heat and no-AC triage, day or night",
      body:
        "An emergency no-heat call treated like a routine tune-up inquiry is a liability for your customer and your reputation. Callacy screens every caller for urgency the moment they ring, captures the system and symptoms, and flags true emergencies to you instantly so the high-value jobs never slip to the next HVAC company.",
      tag: "Voice · Emergency",
      caller: "My furnace stopped overnight and the house is freezing. Nothing comes on when I turn up the thermostat.",
      agent: "I am sorry, that is no fun in this cold. I am flagging this as an emergency and getting a technician headed your way now.",
      outcome: "Emergency flagged to owner",
      detail: "No heat · furnace not starting · SMS + call sent",
    },
    {
      title: "After-hours and peak-season cover",
      body:
        "Your busiest seasons hit nights and weekends hardest. Without 24/7 cover those calls go to voicemail and your competitor picks up instead. Callacy answers every one, sorts urgent from routine, and books the work while you sleep.",
      tag: "Voice · 9:12 PM",
      caller: "The AC quit and it is still 90 in here. Could someone come tomorrow?",
      agent: "You have reached Martinez Heating and Air. We are closed, but I can still help. Is this an emergency or can it wait for morning?",
      outcome: "Booking link texted",
      detail: "Routine · first slot 8:00 AM tomorrow",
    },
    {
      title: "System details and symptoms captured",
      body:
        "The AI collects system details, service history, issue description and location without ever sounding scripted, so your tech knows what they are walking into before they leave the driveway.",
      tag: "Voice · Intake",
      caller: "It is a Carrier unit, maybe eight years old. It is blowing but the air is not cold.",
      agent: "Got it, a Carrier around eight years old blowing warm air. Let me get your address and put you in for a diagnostic.",
      outcome: "Job details captured",
      detail: "Carrier · ~8 yrs · blowing warm · diagnostic booked",
    },
    {
      title: "Booking straight into your calendar",
      body:
        "Callers book directly into your dispatch calendar during the call. No callbacks, no double bookings, no scheduling gaps, and nobody re-typing a job into the system after the fact.",
      tag: "Voice · Booking",
      caller: "Do you have anything Thursday afternoon for a tune-up?",
      agent: "I have Thursday at 2:00 PM open. I will put you down and text you a confirmation right now.",
      outcome: "Appointment booked",
      detail: "Thu 2:00 PM · seasonal tune-up · confirmation sent",
    },
    {
      title: "Filtering the calls that are not a fit",
      body:
        "Your team answers the same questions dozens of times a day: service areas, pricing ranges, availability windows. Callacy handles those, and turns away work outside your area instead of filling your calendar with jobs your techs have to unpick later.",
      tag: "Voice · Screening",
      caller: "Do you cover Fairview? It is about an hour out.",
      agent: "We do not service Fairview, so I do not want to book you and waste your time. Here is who covers that area.",
      outcome: "Out of area, no slot taken",
      detail: "Screened · calendar left clear",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for a no-heat or no-AC emergency" },
    { stat: "End-to-end", label: "from the first ring to a booked job in your calendar" },
    { stat: "Zero", label: "callers sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why HVAC teams switch",
    heading: "Peak season without hiring a seasonal receptionist",
    body:
      "One or two front-desk staff cannot absorb peak-season call volume. Callacy takes every call at once, so a summer heatwave or the first cold snap does not require hiring and training temporary staff.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Callers sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the dispatch board you already run, texts the caller a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["ServiceTitan", "Housecall Pro", "Google Calendar", "HubSpot", "Salesforce", "Zapier"],

  faqs: [
    { question: "What is an AI receptionist for HVAC contractors?", answer: "It is a voice AI that answers your phone 24/7, screens each caller for a no-heat or no-AC emergency versus routine work, captures the system details, and books the visit or texts your booking link. Instead of sending callers to voicemail, every furnace failure or dead AC unit is captured with full context, even during a cold snap at 2am." },
    { question: "Can it tell an emergency from a routine service call?", answer: "Yes. Emergency calls are identified automatically based on what the caller describes. No heat, no cooling, system alarms and carbon monoxide concerns are all flagged immediately, and your on-call technician receives an alert with full call details and the customer location." },
    { question: "Does it work after hours and through peak season?", answer: "Our HVAC after-hours answering service operates identically to your regular business hours, with the same professional greeting, triage logic and dispatch capability. Your customers never know it is after hours, and your on-call team gets exactly the information they need." },
    { question: "Can it book appointments directly into our system?", answer: "Yes. Our HVAC appointment scheduling integration works with most major dispatch and field service management platforms. Appointments are booked in real time during the call with no manual entry required on your end." },
    { question: "Can calls be routed to specific staff members?", answer: "Yes. You define the routing rules: emergency dispatch, routine scheduling, warranty calls and billing inquiries each follow their own path based on your preferences." },
    { question: "Is customer data kept secure?", answer: "All call data is encrypted in transit and at rest, so your customers' personal and home information stays fully protected at all times." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing peak-season jobs to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["AI receptionist", "/solutions/ai-receptionist"],
    ["Smart scheduling", "/solutions/smart-scheduling"],
    ["Plumbing", "/industries/plumbing"],
    ["Electrician", "/industries/electrician"],
    ["Pricing", "/pricing"],
  ],
};
