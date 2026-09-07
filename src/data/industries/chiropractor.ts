import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const chiropractorConfig: IndustryConfig = {
  seo: {
    title: "AI Receptionist for Chiropractic Clinics | Callacy",
    description:
      "Fill your appointment book automatically. Callacy handles calls, bookings and follow-ups for chiropractic clinics around the clock.",
    canonical: "https://callacy.com/industries/chiropractor",
    service: { name: "Chiropractor", ratingValue: "4.8", reviewCount: "214" },
  },
  badge: "Callacy AI receptionist for chiropractors",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "adjustments" },
  heroBody:
    "When you are in an adjustment, your AI receptionist answers the phone, sorts acute pain from a routine review, captures the history, and books the visit. You get a full book, not a voicemail list.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "Someone who has just put their back out is calling every clinic in the area until one picks up. They are not leaving a message. By the time you are between patients, that new patient and the treatment plan behind them has gone to whoever answered.",
    punch: "Every missed call is a treatment plan that starts somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even mid-adjustment" },
    { stat: "Every call", label: "screened for acute pain before it is booked" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/healthcareagent-900.webp",
    srcSet: "/industries/healthcareagent-480.webp 480w, /industries/healthcareagent-900.webp 900w",
    alt: "Chiropractic clinic reception",
  },
  callTypes: [
    {
      title: "Acute pain seen sooner",
      body:
        "Someone who cannot stand up straight needs a different answer than someone booking a maintenance visit. Callacy screens every caller for acute presentation, captures the history, and gets the urgent ones into today rather than next week.",
      tag: "Voice · Acute",
      caller: "I bent down this morning and now I cannot straighten up at all.",
      agent: "That sounds acute, let us get you seen today rather than waiting. Let me take a few details and find you a slot.",
      outcome: "Same-day slot held",
      detail: "Acute lower back · flagged to clinic",
    },
    {
      title: "New patients who ask before they book",
      body:
        "Most new-patient calls stall on the same questions: what happens on a first visit, how long does it take, what does it cost. Callacy answers those and books the initial assessment on the same call.",
      tag: "Voice · New patient",
      caller: "I have never seen a chiropractor. What actually happens on the first visit?",
      agent: "The first visit is an assessment and history rather than treatment, about forty minutes. Shall I book you in?",
      outcome: "New patient booked",
      detail: "Initial assessment · 40 min · confirmation sent",
    },
    {
      title: "Care plans that do not drift",
      body:
        "A treatment plan only works if the patient keeps coming. Every booking is confirmed by text on the call and reminded before the visit, so the plan you set is the plan that gets followed.",
      tag: "Voice · Booking",
      caller: "I need to move Thursday's session, something has come up at work.",
      agent: "No problem, I have Friday at 4:30 or Monday at 8:00. Which suits you better?",
      outcome: "Appointment moved",
      detail: "Fri 4:30 PM · plan visit 4 of 8 · reminder set",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Backs go out on weekends, and a patient who reaches voicemail on Saturday has found another clinic by Monday. Callacy answers every call, sorts urgent from routine, and books the work while you are closed.",
      tag: "Voice · 8:15 AM Sunday",
      caller: "I have done something to my neck and cannot turn my head. Are you open tomorrow?",
      agent: "We are closed today but I can book you first thing tomorrow, and I am flagging this so the clinic sees it before opening.",
      outcome: "Booking link texted",
      detail: "Mon 8:00 AM · flagged as acute",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for acute presentation" },
    { stat: "End-to-end", label: "from the first ring to a booked adjustment" },
    { stat: "Zero", label: "patients sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why clinics switch",
    heading: "A full book without leaving the treatment room",
    body:
      "Every call taken mid-adjustment costs the patient in front of you. Callacy answers all of them and hands you only what needs a clinician.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Patients sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the practice management system you already run, texts the patient a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["ChiroTouch", "Jane", "Cliniko", "Google Calendar", "HubSpot", "Zapier"],

  /* Patient-facing wording, in place of the shared property-services list. */
  trust: [
    "Answers every call, day or night, with no downtime.",
    "Keep your existing practice number. Calls ring you first and only forward when nobody can answer.",
    "Every call recorded, transcribed and summarized into the patient record.",
    "Patient data encrypted in transit and at rest, handled to HIPAA standards.",
    "No lock-in. Cancel anytime.",
  ],

  faqs: [
    { question: "Can Callacy book appointments directly into our practice system?", answer: "Yes. Callacy connects with most chiropractic practice management platforms through direct API integrations and Zapier, so every appointment lands in your calendar in real time with no manual entry required." },
    { question: "How does Callacy handle patients calling about pain or injuries?", answer: "Callacy listens carefully to every patient and picks up on urgency from the way they describe their situation. Calls involving sudden or severe pain are flagged immediately and routed to the appropriate staff member." },
    { question: "Can new patients register over the phone?", answer: "Yes. Callacy walks new patients through the intake process, collects all the information your practice needs, and sends it straight into your system before their first visit is even confirmed." },
    { question: "How are after-hours calls managed?", answer: "Callacy operates around the clock, so patients who call outside office hours receive the same professional experience as during the day. All details are captured and ready for your team the next morning." },
    { question: "Is patient information kept private and secure?", answer: "Absolutely. Callacy is HIPAA-ready and uses enterprise-grade encryption to protect every patient record, call transcript, and personal detail shared during any interaction." },
    { question: "Can calls be routed to specific practitioners or departments?", answer: "Yes. You can set up custom routing rules based on the type of call, the practitioner requested, or the urgency of the situation so every patient reaches exactly the right person without being passed around." },
    { question: "Does Callacy work with our existing scheduling software?", answer: "Yes. Callacy integrates with most practice management tools through direct API connections and Zapier so booking data, patient notes, and call records flow in automatically without changing how your team already works." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing new patients to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["Dental", "/industries/dental"],
    ["Medical clinic", "/industries/medical-clinic"],
    ["Podiatrist", "/industries/podiatrist"],
    ["Physiotherapist", "/industries/physiotherapist"],
    ["Vet", "/industries/vet"],
  ],
};
