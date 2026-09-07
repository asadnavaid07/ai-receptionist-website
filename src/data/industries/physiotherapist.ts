import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const physiotherapistConfig: IndustryConfig = {
  seo: {
    title: "AI Receptionist for Physiotherapy Clinics | Callacy",
    description:
      "Keep your schedule full without interrupting sessions. Callacy books appointments and answers patient calls for physio clinics around the clock.",
    canonical: "https://callacy.com/industries/physiotherapist",
    service: { name: "Physiotherapist", ratingValue: "4.8", reviewCount: "243" },
  },
  badge: "Callacy AI receptionist for physio clinics",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "sessions" },
  heroBody:
    "When you are hands-on with a patient, your AI receptionist answers the phone, sorts a post-op referral from a routine review, captures the history, and books the session. You get a full diary, not a voicemail list.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "A patient with a fresh injury is calling several clinics until one answers. They are not leaving a message. By the time your session finishes, that assessment and the eight visits of rehab behind it have started somewhere else.",
    punch: "Every missed call is a course of treatment that starts somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even mid-session" },
    { stat: "Every call", label: "screened for acute injury and post-op referrals" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/healthcareagent-900.webp",
    srcSet: "/industries/healthcareagent-480.webp 480w, /industries/healthcareagent-900.webp 900w",
    alt: "Physiotherapy clinic reception",
  },
  callTypes: [
    {
      title: "Acute injuries and post-op referrals",
      body:
        "A post-operative referral has a protocol and a clock; a maintenance visit does not. Callacy screens every caller for acute injury and surgical history, captures the referral details, and gets the time-critical ones booked to protocol.",
      tag: "Voice · Referral",
      caller: "I had a knee reconstruction eight days ago and the surgeon wants physio started this week.",
      agent: "Let us get that booked to the surgeon's timeline. I will take the referral details and find you a slot this week.",
      outcome: "Post-op booked",
      detail: "ACL recon day 8 · referral captured · slot this week",
    },
    {
      title: "Sessions that do not get interrupted",
      body:
        "Every call taken mid-session costs the patient on the table. Callacy answers all of them at once, so hands-on time stays hands-on and the diary still fills.",
      tag: "Voice · 2:30 PM",
      caller: "I wanted to check whether you have anything later this week for my shoulder.",
      agent: "I have Thursday at 5:15 or Friday at 8:00. Which would you prefer?",
      outcome: "Appointment booked",
      detail: "Thu 5:15 PM · shoulder review · confirmation sent",
    },
    {
      title: "Rehab plans that stay on track",
      body:
        "Rehab only works if the patient completes the course. Every booking is confirmed by text on the call and reminded before the session, so a six-week plan does not quietly become three.",
      tag: "Voice · Booking",
      caller: "I need to reschedule Wednesday, I have a work trip.",
      agent: "No problem. I have Monday at 7:30 AM, which keeps your plan on schedule. Shall I move it?",
      outcome: "Appointment moved",
      detail: "Mon 7:30 AM · session 4 of 6 · reminder set",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Injuries happen at weekend sport, and a patient who reaches voicemail on Sunday has found another clinic by Monday. Callacy answers every call and books the work while you are closed.",
      tag: "Voice · 4:45 PM Sunday",
      caller: "I rolled my ankle at football this morning and it is swollen. Can I get in tomorrow?",
      agent: "We are closed today but I can book you first thing tomorrow. Keep it elevated and iced tonight.",
      outcome: "Booking link texted",
      detail: "Mon 8:00 AM · acute ankle · flagged to clinic",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for acute injury and referrals" },
    { stat: "End-to-end", label: "from the first ring to a booked session" },
    { stat: "Zero", label: "patients sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why clinics switch",
    heading: "A full diary without leaving the treatment room",
    body:
      "A physio cannot answer the phone with their hands on a patient. Callacy takes every call at once, so the diary fills without a single session being interrupted.",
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
    { question: "How does Callacy handle a patient calling about a setback in their recovery?", answer: "Callacy listens carefully to the patient's description of their situation. If the call involves sudden pain, unexpected swelling, or a post-procedure concern, it is flagged as urgent and routed to the appropriate therapist immediately, ensuring the patient receives a timely response." },
    { question: "Can Callacy manage incoming referrals from other health providers?", answer: "Yes. When a referral call comes in from a doctor or specialist, Callacy collects all relevant details and books the patient into the right slot. The information goes straight into your system, so your team has everything they need before the first appointment." },
    { question: "What if a patient calls to ask about their home exercise program?", answer: "Callacy takes down the patient's name, contact number, and the nature of their question and passes a complete, accurate message to the right therapist. Nothing gets lost or paraphrased along the way." },
    { question: "Can patients reschedule or cancel their sessions through Callacy?", answer: "Yes. Callacy handles rescheduling and cancellations in real time during the call and automatically updates your calendar, so your team always has an accurate view of the schedule." },
    { question: "Does Callacy connect with physiotherapy scheduling software?", answer: "Yes. Callacy integrates with most practice management platforms via direct API connections and Zapier, so session bookings, patient details, and call records flow into your system automatically, with no manual entry required." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing patients to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["Dental", "/industries/dental"],
    ["Medical clinic", "/industries/medical-clinic"],
    ["Chiropractor", "/industries/chiropractor"],
    ["Podiatrist", "/industries/podiatrist"],
    ["Vet", "/industries/vet"],
  ],
};
