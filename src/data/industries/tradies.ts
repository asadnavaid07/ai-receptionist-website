import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const tradiesConfig: IndustryConfig = {
  seo: {
    title: "AI Phone Answering Service for Tradies | Callacy",
    description:
      "Every call answered, jobs booked, and leads followed up automatically. Callacy keeps your trade business moving while you focus on the work.",
    canonical: "https://callacy.com/industries/tradies",
    service: { name: "Tradies", ratingValue: "4.8", reviewCount: "364" },
  },
  badge: "Callacy AI receptionist for tradies",
  h1: { lead: "Turn missed calls into", accent: "booked", tail: "jobs" },
  heroBody:
    "When your hands are full, your AI receptionist answers the call, sorts the urgent from the routine, captures the job details, and books the work. You get qualified jobs, not a voicemail box to work through at night.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "A customer with a problem is ringing three trades, not one. They will not leave a voicemail and wait for a callback. By the time you are off the tools and going through messages, the job is already booked with whoever answered live.",
    punch: "Every missed call is a job that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even with your hands full" },
    { stat: "Every call", label: "screened for an emergency before it is booked" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/tradiesagent-900.webp",
    srcSet: "/industries/tradiesagent-480.webp 480w, /industries/tradiesagent-900.webp 900w",
    alt: "Tradesperson on a job",
  },
  callTypes: [
    {
      title: "Urgent work triaged, day or night",
      body:
        "An emergency treated like a routine quote request is a liability for your customer and your reputation. Callacy screens every caller for urgency the moment they ring, captures the job and the location, and flags the real ones to you instantly.",
      tag: "Voice · Emergency",
      caller: "Something has gone badly wrong here and I need someone out today, not next week.",
      agent: "Let us get you sorted. Tell me what has happened and I will flag this as urgent and get someone headed your way.",
      outcome: "Emergency flagged to owner",
      detail: "Urgent · same-day · SMS + call sent",
    },
    {
      title: "After-hours and weekend cover",
      body:
        "Most enquiries land outside business hours, which is exactly when your competitors are sending callers to voicemail. Callacy answers every one, sorts urgent from routine, and books the work while you sleep.",
      tag: "Voice · 7:50 PM",
      caller: "I saw your van in the street today. Can you quote a job for me?",
      agent: "Of course. We are closed but I can take the details now and book you in. What is the job?",
      outcome: "Booking link texted",
      detail: "Routine · quote visit · first slot tomorrow",
    },
    {
      title: "Job details captured before you quote",
      body:
        "The AI collects the job, the property, the access and the timeline without ever sounding scripted, so you can price properly instead of guessing from a two-line message.",
      tag: "Voice · Intake",
      caller: "It is a rear extension, we are after a full fit-out. The site is tight for access.",
      agent: "Understood, rear extension, full fit-out, restricted access. Let me take the address and book a site visit.",
      outcome: "Job details captured",
      detail: "Extension · full fit-out · site visit booked",
    },
    {
      title: "Filtering the work that is not a fit",
      body:
        "Your team answers the same questions dozens of times a day: service areas, pricing ranges, availability. Callacy handles those and turns away work outside your area instead of filling your calendar with jobs you have to unpick later.",
      tag: "Voice · Screening",
      caller: "Do you cover out past the ring road? It is about an hour from you.",
      agent: "We do not cover that area, so I do not want to book you and waste your time. Here is who does.",
      outcome: "Out of area, no slot taken",
      detail: "Screened · calendar left clear",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened before it reaches your calendar" },
    { stat: "End-to-end", label: "from the first ring to a booked job" },
    { stat: "Zero", label: "callers sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why tradies switch",
    heading: "A front desk without hiring one",
    body:
      "Most trade businesses do not have someone to answer the phone. Callacy takes every call at once, so a busy week does not depend on who happens to be free to pick up.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Callers sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the calendar you already run, texts the caller a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["ServiceM8", "Jobber", "Housecall Pro", "Google Calendar", "HubSpot", "Zapier"],

  faqs: [
    { question: "Does Callacy only handle phone calls?", answer: "No. Callacy manages phone calls, live website chat, SMS text messages, outbound calling, and automated email all from one platform." },
    { question: "Can Callacy follow up with leads automatically?", answer: "Yes. Callacy uses AI outbound calling and automated text and email follow-ups to reach leads before they go cold without any manual effort from your team." },
    { question: "Can I customize how Callacy sounds for my business?", answer: "Yes. You can train your agent to speak in your brand voice, collect the specific information you need, and represent your business exactly the way you want." },
    { question: "What happens when an urgent call comes in?", answer: "Callacy identifies urgency from the customer's tone and language and routes the call to the right team member immediately so nothing critical gets missed." },
    { question: "Does Callacy work with the software I already use?", answer: "Yes. Callacy connects with most job management, CRM, and scheduling platforms through direct API connections and Zapier." },
    { question: "Is my customer data secure?", answer: "Every call, transcript, and customer record is protected with business-grade encryption and strict data handling practices." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing jobs to", accent: "missed", tail: "calls?" },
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
