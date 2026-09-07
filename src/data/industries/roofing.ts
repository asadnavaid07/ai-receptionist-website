import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const roofingConfig: IndustryConfig = {
  seo: {
    title: "Roofers Missing Calls | Callacy Answers Every Time",
    description:
      "Callacy answers every roofing call, catches storm damage and leaks fast, and books the job into your calendar, any hour, any day, without fail.",
    canonical: "https://callacy.com/industries/roofing",
    service: { name: "Roofing", ratingValue: "4.7", reviewCount: "251" },
  },
  badge: "Callacy AI receptionist for roofers",
  h1: { lead: "Turn Every Missed Call Into a", accent: "Booked", tail: "Roofing Job" },
  heroBody:
    "You are up on a roof with a nail gun in hand, and the phone keeps buzzing in your pocket. Callacy picks it up for you. It talks to the customer, works out if it is a storm damage emergency or a routine quote, notes down what they said, and gets the job booked before you even climb back down.",
  heroHighlight:
    "A leaking roof after a storm will not wait for you to finish the job you are on. The call about it should not wait either.",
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
  },
  duringCall: [
    "Job books straight into your calendar",
    "Customer gets a confirmation text",
    "Damage type and urgency get logged automatically",
    "Call summary lands in your inbox the moment the call ends",
  ],
  certs: ["SOC 2 Type II", "GDPR Compliant", "End to End Encrypted"],

  missed: {
    heading: { lead: "What Happens When Your Phone Just", accent: "Keeps", tail: "Ringing" },
    body:
      "A roof leaking after a storm does not wait for you to call back. A customer with water coming through their ceiling keeps calling numbers until someone answers. If yours rings out, they call the next roofer, and they probably will not call you again.",
    punch: "You will not even notice that missed call. It just quietly disappears.",
  },
  dayOne: [
    { stat: "Answers Anytime", label: "Picks up even at midnight after a storm hits" },
    { stat: "Checks Every Caller", label: "Nothing gets booked until Callacy knows how urgent it is" },
    { stat: "Sets Up Fast", label: "Ready in minutes, keeps your existing number" },
  ],

  photo: {
    src: "/industries/roofingagent-900.webp",
    srcSet: "/industries/roofingagent-480.webp 480w, /industries/roofingagent-900.webp 900w",
    alt: "Roofer on a service call",
  },
  callTypes: [
    {
      title: "Callacy Spots Real Emergencies Fast",
      body:
        "Water pouring through a ceiling after hail damage is not the same as a customer wanting a quote for a re-roof next year. Callacy hears the urgency in a caller's voice, grabs the address and the problem, and gets it to you right away.",
      tag: "Voice · Emergency",
      caller: "A tree branch just came through our roof in the storm and water is pouring in.",
      agent: "Let us get someone to you. I am confirming the address now and flagging this as urgent.",
      outcome: "You get notified immediately",
      detail: "Storm damage · water ingress · text and call sent",
    },
    {
      title: "Callacy Covers Nights and Weekends",
      body:
        "Storms do not check your business hours. Callacy stays on after hours, tells real emergencies apart from things that can wait, and books work in while you are off the clock.",
      tag: "Voice · Sunday evening",
      caller: "I noticed a few shingles missing after the wind the other day.",
      agent: "The office is closed, but I can take the details now and book you the next open slot.",
      outcome: "Booking confirmed by text",
      detail: "Routine · missing shingles · next open slot",
    },
    {
      title: "Callacy Gathers the Full Picture Before You Arrive",
      body:
        "Your team walks in prepared instead of guessing. Callacy asks about the roof type, the problem, and how to get onto the property, all through normal conversation, never a robotic checklist.",
      tag: "Voice · Intake",
      caller: "There is a slow leak near the chimney that shows up whenever it rains heavily.",
      agent: "So a slow leak by the chimney in heavy rain. Let me note the access details and book an inspection.",
      outcome: "Job logged clearly for your team",
      detail: "Chimney leak · access noted · inspection booked",
    },
    {
      title: "Callacy Filters Out Wasted Calls",
      body:
        "Your office answers the same questions over and over, do you cover this suburb, what does an inspection cost. Callacy handles that itself and turns away jobs outside your area.",
      tag: "Voice · Screening",
      caller: "I am a fair way outside town. Do you still come out this far?",
      agent: "That is outside the area we cover, so I will not book a job we cannot reach. Here is who can help where you are.",
      outcome: "Turned away honestly, nothing booked",
      detail: "Your calendar stays clear for real jobs",
    },
  ],

  results: [
    { stat: "24/7", label: "Covers every hour, including right after a storm hits" },
    { stat: "100%", label: "Screens every caller before anything gets booked" },
    { stat: "Hands Free", label: "Runs start to finish without extra admin from you" },
    { stat: "Zero", label: "Calls left sitting in voicemail" },
  ],
  proof: {
    eyebrow: "A Receptionist Without the Payroll",
    heading: "Get Full Phone Coverage Without Hiring Anyone",
    body:
      "Hiring someone just to answer your phone rarely makes sense for a roofing business. So calls get missed while you are up on a job or driving between sites. Callacy answers instantly, no matter how packed your day already is.",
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
    { question: "Does it handle more than just phone calls?", answer: "Yes. It covers calls, website chat, and texts together, so your roofing business is not juggling separate tools during storm season." },
    { question: "What happens if someone calls about a leak right after a storm?", answer: "Callacy flags it instantly and sends it to whoever is on call, so no roofing emergency waits in voicemail while a ceiling is dripping." },
    { question: "Can it handle a flood of calls all at once after a big storm hits?", answer: "Yes. It answers every call at the same time, so your roofing business does not lose customers to hold music or voicemail during your busiest days." },
    { question: "I am not great with tech, will setup be hard?", answer: "No. It takes a few minutes and your roofing business keeps its same phone number." },
    { question: "Can it sound like my business instead of a generic voice?", answer: "Yes. You can shape how it talks so it matches your roofing business, not a script." },
    { question: "Will it know the difference between an emergency tarp job and a routine re-roof quote?", answer: "Yes. Callacy listens for urgency and books roofing emergencies straight away, while routine quotes get scheduled for your next available slot." },
    { question: "Do jobs land in my calendar automatically?", answer: "Yes. They go straight into whatever calendar your roofing business already uses." },
    { question: "Can it tell if a caller is outside my service area?", answer: "Yes. It checks location before booking anything, so your crew is not driven out for nothing." },
    { question: "Is customer data safe when an AI answers the call?", answer: "Yes. Everything stays encrypted during the call and once it is stored, keeping your roofing customers' details protected." },
    { question: "Am I locked into a contract if I try it?", answer: "No. You can stop using it any time, no contract holding your roofing business back." },
  ],

  cta: {
    heading: { lead: "Stop Losing Roofing Jobs to Whoever", accent: "Answers", tail: "First" },
    body: "Setup takes a few minutes. Your number stays the same. Walk away any time, no penalty.",
  },
  related: [
    ["Plumbing", "/industries/plumbing"],
    ["Tradies", "/industries/tradies"],
    ["Chiropractor", "/industries/chiropractor"],
    ["HVAC", "/industries/hvac"],
    ["Car Wash", "/industries/car-wash"],
  ],
};
