import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const medicalClinicConfig: IndustryConfig = {
  seo: {
    title: "AI Virtual Receptionist for Medical Clinics | Callacy",
    description:
      "Patient inquiries handled, appointments booked and follow-ups sent 24/7. Built for clinics that need a dependable front desk without more staff.",
    canonical: "https://callacy.com/industries/medical-clinic",
    service: { name: "Medical Clinic", ratingValue: "4.8", reviewCount: "398" },
  },
  badge: "Callacy AI receptionist for medical clinics",
  h1: { lead: "Turn phone queues into", accent: "booked", tail: "appointments" },
  heroBody:
    "When the front desk is three patients deep, your AI receptionist answers every line at once, screens urgent symptoms from routine scheduling, captures the details, and books the visit. Patients get through, not a hold tone.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "A patient who cannot get through does not try again later. They call another clinic, or they leave it and turn up somewhere more expensive. Every unanswered line is a booked slot that quietly goes elsewhere, and a slot that will not be filled at short notice.",
    punch: "Every missed call is an appointment that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even when the desk is three patients deep" },
    { stat: "Every call", label: "screened for urgent symptoms before it is booked" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/healthcareagent-900.webp",
    srcSet: "/industries/healthcareagent-480.webp 480w, /industries/healthcareagent-900.webp 900w",
    alt: "Medical clinic reception",
  },
  callTypes: [
    {
      title: "Urgent symptoms escalated, not scheduled",
      body:
        "The difference between a routine visit and something that needs attention today is the whole job. Callacy screens every caller against the criteria your practice sets, captures the history, and escalates rather than quietly booking a slot three weeks out.",
      tag: "Voice · Urgent",
      caller: "I have chest tightness and it has been getting worse since this morning.",
      agent: "That needs attention now rather than an appointment. Stay on the line, I am putting you through to the practice immediately.",
      outcome: "Escalated to the practice",
      detail: "Urgent symptom · live transfer · not booked",
    },
    {
      title: "Every line answered at once",
      body:
        "Monday morning is one caller after another and one receptionist. Callacy answers every line simultaneously, so nobody waits on hold and nobody gives up before the queue clears.",
      tag: "Voice · 8:05 AM",
      caller: "I have been on hold twice already this morning trying to book a follow-up.",
      agent: "I am sorry about the wait. I can book that now. Which doctor did you see last time?",
      outcome: "Appointment booked",
      detail: "Follow-up · same clinician · confirmation sent",
    },
    {
      title: "Repeat scripts and results, off the phone",
      body:
        "A large share of the calls a clinic takes are not bookings at all: prescription requests, results queries and the same handful of admin questions. Callacy captures those into a task list for the practice instead of tying up the line.",
      tag: "Voice · Admin",
      caller: "I need a repeat of my blood pressure medication before Friday.",
      agent: "I can take that request now. I have logged it for the practice and someone will confirm before Friday.",
      outcome: "Script request logged",
      detail: "Repeat · flagged to practice · due Friday",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Most patients call when they are not at work, which is exactly when the clinic is closed. Callacy answers every one, escalates what cannot wait, and books the rest into the morning.",
      tag: "Voice · 7:40 PM",
      caller: "Is there anything tomorrow? I cannot take time off during the week.",
      agent: "We are closed but I can still book you. I have Saturday morning at 9:20. Shall I put you down?",
      outcome: "Appointment booked",
      detail: "Sat 9:20 AM · confirmation sent",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for urgent symptoms first" },
    { stat: "End-to-end", label: "from the first ring to a booked appointment" },
    { stat: "Zero", label: "patients left on hold" },
  ],
  proof: {
    eyebrow: "Why clinics switch",
    heading: "Monday morning without a phone queue",
    body:
      "One receptionist can hold one line. Callacy answers all of them at once, so the desk can look after the waiting room while the phones look after themselves.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Patients left on hold", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the practice management system you already run, texts the patient a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["Epic", "athenahealth", "Cerner", "Google Calendar", "HubSpot", "Zapier"],

  /* Patient-facing wording, in place of the shared property-services list. */
  trust: [
    "Answers every call, day or night, with no downtime.",
    "Keep your existing practice number. Calls ring you first and only forward when nobody can answer.",
    "Every call recorded, transcribed and summarized into the patient record.",
    "Patient data encrypted in transit and at rest, handled to HIPAA standards.",
    "No lock-in. Cancel anytime.",
  ],

  faqs: [
    { question: "Can Callacy book appointments directly into our clinic system?", answer: "Yes. Callacy connects with most practice management platforms through direct API integrations and Zapier, so every appointment lands in your calendar in real time with no manual entry required." },
    { question: "How does Callacy handle prescription refill requests?", answer: "When a patient calls to request a refill, Callacy collects the patient's name, contact number, and medication details, and logs the request directly for your clinical team to act on, without the patient having to wait on hold." },
    { question: "What happens when a patient calls with an urgent medical concern?", answer: "Callacy detects the patient's urgency from the moment it hears the patient's tone and language. The call gets flagged immediately and routed to the right staff member, so no critical situation ever slips through." },
    { question: "How are after-hours patient calls managed?", answer: "Callacy runs around the clock, so patients who call after hours receive the same professional response as during the day. All details are captured and ready for your team first thing in the morning." },
    { question: "Can new patients register or provide their information over the phone?", answer: "Yes. Callacy walks new patients through the intake process, collects all the details your clinic needs, and sends everything straight into your system before the first appointment is even booked." },
    { question: "Is patient information kept private and secure?", answer: "Absolutely. Callacy is HIPAA-ready and uses enterprise-grade encryption to protect every patient record, call transcript, and personal detail shared during any interaction." },
    { question: "Can calls be directed to specific doctors or departments?", answer: "Yes. You can set up custom routing rules based on the reason for the call, the required department, or the urgency level, so that every patient reaches the exact right person without being transferred multiple times." },
    { question: "Does Callacy work with our existing practice management software?", answer: "Yes. Callacy integrates with most clinic software through direct API connections and Zapier so your booking data, patient notes, and call records flow in automatically without disrupting how your team already works." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing patients to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["Dental", "/industries/dental"],
    ["Chiropractor", "/industries/chiropractor"],
    ["Podiatrist", "/industries/podiatrist"],
    ["Physiotherapist", "/industries/physiotherapist"],
    ["Vet", "/industries/vet"],
  ],
};
