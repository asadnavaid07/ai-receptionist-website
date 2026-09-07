import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const electricianConfig: IndustryConfig = {
  seo: {
    title: "Electricians Missing Calls | Callacy Answers Every Time",
    description:
      "Callacy answers every electrical call, catches power outages and hazards fast, and books the job into your calendar, any hour, any day, without fail.",
    canonical: "https://callacy.com/industries/electrician",
    service: { name: "Electrician", ratingValue: "4.7", reviewCount: "286" },
  },
  badge: "Callacy AI receptionist for electricians",
  h1: { lead: "Stop Losing Electrical Jobs to a Ringing Phone", accent: "Nobody", tail: "Answers" },
  heroBody:
    "You are up in the roof cavity with your hands full of wire, and the phone keeps ringing. Callacy picks it up for you. It talks to the customer, works out if it is a live wire or a power outage that cannot wait, notes down what they said, and gets the job booked before you even climb back down.",
  heroHighlight:
    "A sparking outlet will not wait for you to finish the job you are on. The call about it should not wait either.",
  heroFine: "Keep your number. Set up in minutes. Cancel any time.",
  buttons: { primary: "Try It Free", secondary: "See How It Works", talk: "Talk to Us" },
  sections: {
    callTypes: { lead: "Different Calls Need Different Handling, Callacy Knows the", accent: "Difference" },
    results: { lead: "This Is What Changes Once", accent: "Callacy", tail: "Takes Over" },
    integrationsEyebrow: "Jobs Land in the Calendar You Already Use",
    integrations: { lead: "No New App, It Just", accent: "Syncs", tail: "With What You Use" },
    toolsLabel: "Works With Tools You Already Use",
    trustEyebrow: "Steady, Even When the Day Goes Sideways",
    trust: { lead: "Built to Hold Up When Every Line Is", accent: "Ringing", tail: "at Once" },
    securityCta: "See How Data Is Protected",
    faq: { lead: "Questions Electricians Ask Before", accent: "Signing", tail: "Up" },
  },
  duringCall: [
    "Job books straight into your calendar",
    "Customer gets a confirmation text",
    "Fault type and urgency get logged automatically",
    "Call summary lands in your inbox the moment the call ends",
  ],
  certs: ["SOC 2 Type II", "GDPR Compliant", "End to End Encrypted"],

  missed: {
    heading: { lead: "What Happens When Your Phone Just", accent: "Keeps", tail: "Ringing" },
    body:
      "A dead power board or a sparking switch does not wait for you to call back. A customer with no power keeps calling numbers until someone answers. If yours rings out, they call the next electrician, and they probably will not call you again.",
    punch: "You will not even notice that missed call. It just quietly disappears.",
  },
  dayOne: [
    { stat: "Answers Anytime", label: "Picks up even at 3am when the power cuts out" },
    { stat: "Checks Every Caller", label: "Nothing gets booked until Callacy knows how urgent it is" },
    { stat: "Sets Up Fast", label: "Ready in minutes, keeps your existing number" },
  ],

  photo: {
    src: "/industries/electricianagent-900.webp",
    srcSet: "/industries/electricianagent-480.webp 480w, /industries/electricianagent-900.webp 900w",
    alt: "Electrician on a service call",
  },
  callTypes: [
    {
      title: "Callacy Spots Real Emergencies Fast",
      body:
        "A tripped switchboard with a burning smell is not the same as a light fitting that can wait until next week. Callacy hears the urgency in a caller's voice, grabs the address and the problem, and gets it to you right away.",
      tag: "Voice · Emergency",
      caller: "My power board is sparking and it smells like something is burning.",
      agent: "Switch it off at the mains if it is safe to do so. Let me confirm the address, I am flagging this as urgent now.",
      outcome: "You get notified immediately",
      detail: "Sparking board · burning smell · text and call sent",
    },
    {
      title: "Callacy Covers Nights and Weekends",
      body:
        "Power problems do not care what day it is. Callacy stays on after hours, tells real emergencies apart from things that can wait, and books work while you are off the clock.",
      tag: "Voice · Sunday night",
      caller: "A power point in one of the bedrooms has stopped working completely.",
      agent: "The office is closed, but I can take the details now and book you the next open slot.",
      outcome: "Booking confirmed by text",
      detail: "Routine · single power point · next open slot",
    },
    {
      title: "Callacy Gathers the Full Picture Before You Arrive",
      body:
        "Your team walks in prepared instead of guessing. Callacy asks about the circuit, the problem, and how to get onto the property, all through normal conversation, never a robotic checklist.",
      tag: "Voice · Intake",
      caller: "The switchboard trips every time we run the kettle and the dryer at the same time.",
      agent: "So it trips under load with the kettle and dryer together. Let me note the access details and book a visit.",
      outcome: "Job logged clearly for your team",
      detail: "Circuit tripping under load · access noted · visit booked",
    },
    {
      title: "Callacy Filters Out Wasted Calls",
      body:
        "Your office answers the same questions over and over, do you cover this suburb, what does a call out cost? Callacy handles that itself and turns away jobs outside your area.",
      tag: "Voice · Screening",
      caller: "I am a fair way outside town. Do you still come out this far?",
      agent: "That is outside the area we cover, so I will not book a job we cannot reach. Here is who can help where you are.",
      outcome: "Turned away honestly, nothing booked",
      detail: "Your calendar stays clear for real jobs",
    },
  ],

  results: [
    { stat: "24/7", label: "Covers every hour, including the middle of the night" },
    { stat: "100%", label: "Screens every caller before anything gets booked" },
    { stat: "Hands Free", label: "Runs start to finish without extra admin from you" },
    { stat: "Zero", label: "Calls left sitting in voicemail" },
  ],
  proof: {
    eyebrow: "A Receptionist Without the Payroll",
    heading: "Get Full Phone Coverage Without Hiring Anyone",
    body:
      "Hiring someone just to answer your phone rarely makes sense for an electrical business. So calls get missed while you are up a ladder or behind a switchboard. Callacy answers instantly, no matter how packed your day already is.",
    rows: [
      ["Calls answered right away", "Every time"],
      ["Calls sent to voicemail", "None"],
      ["Time to get started", "Under 5 minutes"],
    ],
    cta: "Check Out Pricing",
  },

  integrationsBody:
    "Callacy connects to the calendar you already run your business on. Nothing new to learn. Once a call ends, your customer gets a text, and you get the full job notes in your inbox within seconds.",
  integrations: ["ServiceM8", "Jobber", "Housecall Pro", "Google Calendar", "HubSpot", "Zapier"],

  trust: [
    "Answers calls every day of the year, no exceptions",
    "Keeps your existing number, calls just forward through",
    "Records and summarizes every call automatically",
    "Encrypts data during the call and after it is stored",
    "Skips the contract, you can leave whenever you want",
  ],

  faqs: [
    { question: "Does it handle more than just phone calls?", answer: "Yes. It covers calls, website chat, and texts together, so you are not juggling separate tools." },
    { question: "What happens if someone calls about sparking wires or no power?", answer: "Callacy flags it instantly and sends it to whoever is on call, no waiting in voicemail." },
    { question: "I am not great with tech, will setup be hard?", answer: "No. It takes a few minutes and you keep your same phone number." },
    { question: "Can it sound like my business instead of a generic voice?", answer: "Yes. You can shape how it talks so it matches your business." },
    { question: "Do jobs land in my calendar automatically?", answer: "Yes. They go straight into whatever calendar you already use." },
    { question: "Can it tell if a caller is outside my service area?", answer: "Yes. It checks location before booking anything, so you are not sending a truck out for nothing." },
    { question: "Is customer data safe when an AI answers the call?", answer: "Yes. Everything stays encrypted during the call and once it is stored." },
    { question: "Am I locked into a contract if I try it?", answer: "No. You can stop using it any time." },
  ],

  cta: {
    heading: { lead: "Stop Losing Electrical Jobs to Whoever", accent: "Answers", tail: "First" },
    body: "Setup takes a few minutes. Your number stays the same. Walk away any time, no penalty.",
  },
  related: [
    ["Salons & Spa", "/industries/salon-and-spa"],
    ["Automotive Shop", "/industries/automotive"],
    ["Insurance", "/industries/insurance"],
    ["Vet", "/industries/vet"],
    ["Healthcare", "/industries/healthcare"],
  ],
};
