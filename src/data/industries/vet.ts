import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const vetConfig: IndustryConfig = {
  seo: {
    title: "AI Virtual Receptionist for Vet Clinics | Callacy",
    description:
      "Every call answered and every appointment booked without interrupting care. Built for vet clinics too busy to miss a call.",
    canonical: "https://callacy.com/industries/vet",
    service: { name: "Veterinary", ratingValue: "4.8", reviewCount: "276" },
  },
  badge: "Callacy AI receptionist for vet clinics",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "consults" },
  heroBody:
    "When you are in surgery or mid-consult, your AI receptionist answers the phone, sorts a genuine emergency from a routine vaccination, captures the animal's history, and books the visit. Owners get through, not a voicemail.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "An owner whose dog has just eaten something it should not have is frightened and will not leave a message. They call the next clinic, or the emergency hospital across town. By the time the consult finishes, that client and every visit their pet will need has gone elsewhere.",
    punch: "Every missed call is a client that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even mid-surgery" },
    { stat: "Every call", label: "screened for a genuine animal emergency" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/healthcareagent-900.webp",
    srcSet: "/industries/healthcareagent-480.webp 480w, /industries/healthcareagent-900.webp 900w",
    alt: "Veterinary clinic reception",
  },
  callTypes: [
    {
      title: "Emergencies triaged, not scheduled",
      body:
        "A suspected poisoning, a bloated abdomen or a road accident needs a different answer than a vaccination booking. Callacy screens every caller against the criteria your clinic sets, captures species, weight and history, and escalates immediately.",
      tag: "Voice · Emergency",
      caller: "My dog has eaten a whole bar of dark chocolate, he is about ten kilos.",
      agent: "That is potentially toxic at that weight. Do not wait, I am putting you through to the clinic now and flagging it as an emergency.",
      outcome: "Escalated to the clinic",
      detail: "Chocolate toxicity · 10kg dog · live transfer",
    },
    {
      title: "After-hours and overnight cover",
      body:
        "Animals get sick at night, and an owner who reaches voicemail is already driving to the emergency hospital. Callacy answers every call, escalates what cannot wait, and books the rest into the morning.",
      tag: "Voice · 11:30 PM",
      caller: "My cat has not eaten for two days and is hiding. Should I be worried?",
      agent: "Two days without food matters in cats. I am flagging this for the clinic and booking you first thing, and I will note who to call if she worsens overnight.",
      outcome: "Booking link texted",
      detail: "First slot 8:30 AM · flagged for review",
    },
    {
      title: "Vaccinations, boosters and the routine diary",
      body:
        "Boosters, flea treatments and annual checks are the work that keeps a clinic viable, and they are the first thing to slip when the phone goes unanswered. Callacy books them straight into the diary.",
      tag: "Voice · Booking",
      caller: "I got a reminder that Bella is due for her annual vaccination.",
      agent: "I have Thursday at 2:00 PM with the nurse. I will book that and text you a confirmation.",
      outcome: "Appointment booked",
      detail: "Thu 2:00 PM · annual booster · confirmation sent",
    },
    {
      title: "Prices, prescriptions and the same five questions",
      body:
        "A large share of a vet clinic's calls are consult prices, worming advice, food orders and repeat prescriptions. Callacy handles those and captures anything needing a vet as a task, instead of tying up the line.",
      tag: "Voice · Admin",
      caller: "I need a repeat of the arthritis medication for my old labrador.",
      agent: "I can log that request now. The vet will review it and the practice will confirm when it is ready to collect.",
      outcome: "Script request logged",
      detail: "Repeat · flagged for vet review",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for a genuine emergency" },
    { stat: "End-to-end", label: "from the first ring to a booked consult" },
    { stat: "Zero", label: "owners sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why clinics switch",
    heading: "A full diary without interrupting surgery",
    body:
      "A clinic in theatre cannot answer the phone, and that is exactly when the anxious calls arrive. Callacy answers all of them and escalates only what genuinely needs a vet.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Owners sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the practice management system you already run, texts the owner a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["ezyVet", "Cornerstone", "Vetstoria", "Google Calendar", "HubSpot", "Zapier"],

  /* Patient-facing wording, in place of the shared property-services list. */
  trust: [
    "Answers every call, day or night, with no downtime.",
    "Keep your existing practice number. Calls ring you first and only forward when nobody can answer.",
    "Every call recorded, transcribed and summarized into the patient record.",
    "Patient data encrypted in transit and at rest, handled to HIPAA standards.",
    "No lock-in. Cancel anytime.",
  ],

  faqs: [
    { question: "Can Callacy handle emergency calls from pet owners?", answer: "Yes. Callacy picks up on urgency from the way a client describes their pet's condition. Calls involving serious symptoms, potential poisoning, or sudden deterioration get flagged immediately and routed to the right staff member without any delay." },
    { question: "How does Callacy manage appointment bookings for different types of pets?", answer: "Callacy collects all the relevant details during the call including the type of animal, the reason for the visit, and the preferred time slot. Everything goes straight into your scheduling system so your team knows exactly what to expect before the appointment." },
    { question: "Can clients call to ask about vaccinations or medication refills?", answer: "Yes. Callacy handles routine inquiries about vaccination schedules, medication, and treatment plans so your front desk team does not have to stop what they are doing to answer the same questions throughout the day." },
    { question: "What happens when a client calls after the clinic has closed?", answer: "Callacy operates around the clock so after-hours callers get a professional, caring response just like they would during opening hours. All client and pet details are captured and ready for your team first thing in the morning." },
    { question: "Does Callacy integrate with veterinary practice management software?", answer: "Yes. Callacy connects with most veterinary and practice management platforms through direct API integrations and Zapier so bookings, client notes, and call records flow into your system automatically with no manual entry needed." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing clients to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["Dental", "/industries/dental"],
    ["Medical clinic", "/industries/medical-clinic"],
    ["Chiropractor", "/industries/chiropractor"],
    ["Podiatrist", "/industries/podiatrist"],
    ["Physiotherapist", "/industries/physiotherapist"],
  ],
};
