import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const podiatristConfig: IndustryConfig = {
  seo: {
    title: "AI Phone Answering Service for Podiatrists | Callacy",
    description:
      "Patient calls answered, appointments booked, and urgent foot care routed automatically. Callacy keeps your podiatry practice booked without more staff.",
    canonical: "https://callacy.com/industries/podiatrist",
    service: { name: "Podiatrist", ratingValue: "4.7", reviewCount: "168" },
  },
  badge: "Callacy AI receptionist for podiatrists",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "consultations" },
  heroBody:
    "When you are treating a patient, your AI receptionist answers the phone, sorts an infected wound from a routine nail trim, captures the history, and books the consultation. You get a full clinic, not a voicemail list.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "A diabetic patient with a foot wound who cannot get through does not simply try again tomorrow. They wait, and the problem gets more serious and more expensive to treat. Meanwhile the routine bookings behind them go to whoever picked up.",
    punch: "Every missed call is a consultation that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even mid-consultation" },
    { stat: "Every call", label: "screened for wounds, infection and diabetic risk" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/healthcareagent-900.webp",
    srcSet: "/industries/healthcareagent-480.webp 480w, /industries/healthcareagent-900.webp 900w",
    alt: "Podiatry clinic reception",
  },
  callTypes: [
    {
      title: "Wounds and diabetic feet flagged first",
      body:
        "An ulcer on a diabetic foot is not a routine booking, and it should never be scheduled three weeks out by default. Callacy screens every caller for wounds, infection and diabetic history, and escalates the ones that cannot wait.",
      tag: "Voice · Urgent",
      caller: "My father is diabetic and there is a sore on his heel that has started weeping.",
      agent: "That needs looking at quickly given the diabetes. I am flagging this to the clinic now and finding the earliest slot.",
      outcome: "Flagged to clinic",
      detail: "Diabetic · weeping wound · earliest slot held",
    },
    {
      title: "Routine care that fills the gaps",
      body:
        "Nail care, orthotic reviews and callus work fill the diary between the urgent cases. Callacy books those straight in, so the routine work is not competing with the phone for your receptionist's attention.",
      tag: "Voice · Booking",
      caller: "I am due for my regular nail treatment, it has been about ten weeks.",
      agent: "I have Tuesday at 11:00 or Thursday at 3:00. Which works better for you?",
      outcome: "Appointment booked",
      detail: "Tue 11:00 AM · routine nail care · confirmation sent",
    },
    {
      title: "Orthotics and the questions before them",
      body:
        "Custom orthotics are a considered purchase and most callers ask the same things first: how long, how much, will insurance cover it. Callacy answers those and books the biomechanical assessment on the same call.",
      tag: "Voice · New patient",
      caller: "How long does it take to get custom orthotics, and what does the assessment involve?",
      agent: "The assessment takes about an hour, and orthotics are usually ready in two to three weeks. Shall I book the assessment?",
      outcome: "New patient booked",
      detail: "Biomechanical assessment · 60 min",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Patients call when they are not at work, which is when the clinic is closed. Callacy answers every one, escalates what cannot wait, and books the rest into the week.",
      tag: "Voice · 7:10 PM",
      caller: "I think I have an ingrown toenail and it is getting quite painful.",
      agent: "We are closed but I can book you. If it becomes hot or swollen overnight, please seek same-day care. I have Wednesday at 9:30.",
      outcome: "Booking link texted",
      detail: "Wed 9:30 AM · ingrown nail · safety-net advice given",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for wounds and diabetic risk" },
    { stat: "End-to-end", label: "from the first ring to a booked consultation" },
    { stat: "Zero", label: "patients sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why practices switch",
    heading: "A full clinic without a second receptionist",
    body:
      "A single-room practice cannot answer the phone and treat a patient at the same time. Callacy takes every call at once so the clinic keeps running either way.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Patients sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the practice management system you already run, texts the patient a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["Cliniko", "Jane", "Nookal", "Google Calendar", "HubSpot", "Zapier"],

  /* Patient-facing wording, in place of the shared property-services list. */
  trust: [
    "Answers every call, day or night, with no downtime.",
    "Keep your existing practice number. Calls ring you first and only forward when nobody can answer.",
    "Every call recorded, transcribed and summarized into the patient record.",
    "Patient data encrypted in transit and at rest, handled to HIPAA standards.",
    "No lock-in. Cancel anytime.",
  ],

  faqs: [
    { question: "Can Callacy handle calls from diabetic patients with urgent foot concerns?", answer: "Yes. Callacy picks up on urgency the moment it hears it. Calls from patients reporting worsening wounds, numbness, or sudden swelling are flagged immediately and routed to the appropriate clinical staff without delay." },
    { question: "How does Callacy manage appointment bookings for podiatry procedures?", answer: "Callacy books appointments in real time during the call. Whether a patient is coming in for nail surgery, an orthotic fitting, or a routine checkup, the visit gets confirmed on the spot, and the details go straight into your scheduling system." },
    { question: "Can patients ask about custom orthotics or treatment costs over the phone?", answer: "Yes. Callacy handles inquiries about treatments, pricing, and what to expect before a procedure so your front desk team does not have to stop what they are doing to answer the same questions repeatedly." },
    { question: "What happens when a patient calls outside clinic hours?", answer: "Callacy operates around the clock, so after-hours callers get a professional response just like they would during the day. All patient details are captured and delivered to your team first thing in the morning, ready to act on." },
    { question: "Does Callacy integrate with podiatry practice management software?", answer: "Yes. Callacy connects with most practice management platforms through direct API integrations and Zapier so bookings, patient notes, and call records flow into your system automatically without any manual entry." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing patients to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["Dental", "/industries/dental"],
    ["Medical clinic", "/industries/medical-clinic"],
    ["Chiropractor", "/industries/chiropractor"],
    ["Physiotherapist", "/industries/physiotherapist"],
    ["Vet", "/industries/vet"],
  ],
};
