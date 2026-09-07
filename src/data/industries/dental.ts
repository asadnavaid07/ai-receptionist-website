import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const dentalConfig: IndustryConfig = {
  seo: {
    title: "AI Phone Agent for Dental Practices | Callacy",
    description:
      "Dental appointments booked, SMS reminders sent, and patient questions answered by phone and chat. Reduce no-shows and keep your schedule full.",
    canonical: "https://callacy.com/industries/dental",
    service: { name: "Dental", ratingValue: "4.8", reviewCount: "341" },
  },
  badge: "Callacy AI receptionist for dental practices",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "chairs" },
  heroBody:
    "When your team is chairside, your AI receptionist answers the phone, tells a broken tooth from a routine cleaning, captures the patient details, and books the appointment. You get a full schedule, not a voicemail box.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "A patient in pain will not leave a voicemail and wait for a callback. They call the next practice with an opening. By the time your front desk is free, that emergency appointment and every recall visit behind it belongs to someone else.",
    punch: "Every missed call is a chair that sits empty.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even when the whole team is chairside" },
    { stat: "Every call", label: "screened for dental pain or trauma" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/dentalagent-900.webp",
    srcSet: "/industries/dentalagent-480.webp 480w, /industries/dentalagent-900.webp 900w",
    alt: "Dental practice front desk",
  },
  callTypes: [
    {
      title: "Dental emergencies triaged first",
      body:
        "A knocked-out tooth has a window measured in hours; a cleaning does not. Callacy screens every caller for pain, swelling and trauma the moment they ring, captures the history, and flags true emergencies so they are seen the same day rather than left in a message queue.",
      tag: "Voice · Emergency",
      caller: "My son knocked his front tooth out at football, we have it in milk. What do we do?",
      agent: "You have done exactly the right thing keeping it in milk. I am flagging this as an emergency and getting you in this afternoon.",
      outcome: "Emergency flagged to practice",
      detail: "Avulsed tooth · same-day slot · SMS + call sent",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Toothache does not keep office hours, and a patient who reaches voicemail on a Sunday has found another practice by Monday. Callacy answers every call, sorts urgent from routine, and books the work overnight.",
      tag: "Voice · 9:20 PM",
      caller: "I have had a dull ache under a crown for a couple of days. Can I get in this week?",
      agent: "We are closed but I can still book you. That is not an emergency, so let me find you the first routine slot this week.",
      outcome: "Booking link texted",
      detail: "Routine · first slot Wednesday 10:00 AM",
    },
    {
      title: "New patients and insurance questions",
      body:
        "Most new-patient calls are lost to the same three questions: are you taking patients, do you take my insurance, and what will it cost. Callacy answers all three and books the exam on the same call.",
      tag: "Voice · New patient",
      caller: "Are you taking new patients, and do you take my plan?",
      agent: "We are taking new patients. I can note your plan and the front desk will verify it before your visit. Shall I book your first exam?",
      outcome: "New patient booked",
      detail: "Exam + X-rays · insurance noted for verification",
    },
    {
      title: "Reminders and the no-show problem",
      body:
        "Empty chairs cost more than busy phones. Every booking is confirmed by text on the call and reminded before the appointment, so the schedule you leave on Friday is the schedule you arrive to on Monday.",
      tag: "Voice · Booking",
      caller: "I need to move my cleaning from Thursday to the following week.",
      agent: "No problem. I have Tuesday the 14th at 2:00 PM. I will move it and text you the new confirmation.",
      outcome: "Appointment moved",
      detail: "Tue 2:00 PM · hygiene · reminder scheduled",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for pain, swelling or trauma" },
    { stat: "End-to-end", label: "from the first ring to a booked chair" },
    { stat: "Zero", label: "patients sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why practices switch",
    heading: "A full schedule without a second front-desk hire",
    body:
      "One receptionist cannot answer the phone, check a patient in and verify insurance at the same time. Callacy takes every call at once so the desk can look after the person standing in front of it.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Patients sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the practice management system you already run, texts the patient a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["Dentrix", "Open Dental", "Eaglesoft", "Google Calendar", "HubSpot", "Zapier"],

  /* Patient-facing wording, in place of the shared property-services list. */
  trust: [
    "Answers every call, day or night, with no downtime.",
    "Keep your existing practice number. Calls ring you first and only forward when nobody can answer.",
    "Every call recorded, transcribed and summarized into the patient record.",
    "Patient data encrypted in transit and at rest, handled to HIPAA standards.",
    "No lock-in. Cancel anytime.",
  ],

  faqs: [
    { question: "Does Callacy actually answer calls overnight and on weekends?", answer: "Yes. Callacy stays on duty every hour of every day, including late nights, weekends, and public holidays. Whether someone calls your medical clinic at 2 AM with a painful emergency or a new patient rings in on a Sunday morning, the phone gets answered with a warm, professional greeting on the very first ring." },
    { question: "Will it book appointments straight into our existing calendar?", answer: "It will. Callacy connects with the practice management and calendar tools you already rely on, so new bookings, reschedules, and confirmations appear in your system in real time. Your front desk sees the same up-to-date schedule it always has, just without the manual data entry." },
    { question: "Can it tell the difference between a routine call and a real emergency?", answer: "That is one of its core strengths. Callacy listens to each caller's actual needs and tailors the conversation accordingly. A cleaning request goes into the booking queue, while a cracked tooth or sudden swelling gets flagged as urgent and routed to the right person without delay." },
    { question: "How accurate are the messages it takes?", answer: "Callacy captures call details with 99.8% transcription accuracy, then delivers a tidy summary after every call. You receive the caller's name, contact number, the reason for the call, and any follow-up they expect, so nothing important gets lost in translation." },
    { question: "Is this only useful for dental offices, or other practices too?", answer: "It works across a wide range of practices. The same system that supports a dental front desk can just as easily handle calls for a Physiotherapist managing a packed treatment schedule or a Chiropractor juggling new patient inquiries and recurring adjustments. The conversation simply adapts to your field." },
    { question: "Is patient information kept secure?", answer: "Yes. Callacy is built with enterprise-grade security and strict data handling practices, so every detail a patient shares stays protected from the first hello to the final follow-up." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing patients to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["Medical clinic", "/industries/medical-clinic"],
    ["Chiropractor", "/industries/chiropractor"],
    ["Podiatrist", "/industries/podiatrist"],
    ["Physiotherapist", "/industries/physiotherapist"],
    ["Vet", "/industries/vet"],
  ],
};
