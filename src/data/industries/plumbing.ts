import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const plumbingConfig: IndustryConfig = {
  seo: {
    title: "Plumbers Missing Calls? Callacy Answers Every Time",
    description:
      "Callacy takes every plumbing call, spots burst pipes and leaks that cannot wait, and gets the job onto your schedule automatically, any hour, any day.",
    canonical: "https://callacy.com/industries/plumbing",
    service: { name: "Plumbing", ratingValue: "4.8", reviewCount: "412" },
  },
  badge: "Callacy AI receptionist for plumbers",
  h1: { lead: "Stop Losing Plumbing Jobs to a Ringing Phone", accent: "Nobody", tail: "Answers" },
  heroBody:
    "You are under a sink with wet hands, and the phone keeps ringing. Callacy picks it up for you. It talks to the customer, works out if water is actively flooding their kitchen right now, notes down what they said, and gets the job booked before you even finish the job you are on.",
  heroHighlight:
    "A leaking pipe does not wait for you to finish the job you are on. Neither should the call that reports it.",
  heroFine: "Your number stays yours, setup takes minutes, walk away whenever you like.",
  buttons: { primary: "Try It Free", secondary: "See How It Works", talk: "Talk to Us" },
  sections: {
    callTypes: { lead: "Different Calls Need Different Handling, Callacy Knows the", accent: "Difference" },
    results: { lead: "This Is What Changes Once", accent: "Callacy", tail: "Takes Over" },
    integrationsEyebrow: "Jobs Land in the Calendar You Already Rely On",
    integrations: { lead: "No New System to Learn, It Just", accent: "Syncs", tail: "With What You Use" },
    toolsLabel: "Works Alongside Tools You Already Rely On",
    trustEyebrow: "Steady, Even When the Day Goes Sideways",
    trust: { lead: "Built to Hold Up When Every Line Is", accent: "Ringing", tail: "at Once" },
    securityCta: "See How Data Is Protected",
  },
  duringCall: [
    "Job booked directly into your existing calendar",
    "Text confirmation sent to the customer automatically",
    "Fixture type and urgency level recorded for your records",
    "Call summary emailed to you the second the call ends",
  ],
  certs: ["SOC 2 Type II", "GDPR Compliant", "End to End Encrypted"],

  missed: {
    heading: { lead: "What Happens When Your Phone Just", accent: "Keeps", tail: "Ringing" },
    body:
      "Water does not pause while you finish a job across town. A customer with a burst pipe or an overflowing toilet is going to keep calling numbers until one of them answers. If yours rings out, they have already moved on to the next plumber on the list, and there is a good chance they will never call you again for anything.",
    punch: "You will not even see that missed opportunity on your call log. It just quietly disappears.",
  },
  dayOne: [
    { stat: "Around the Clock", label: "Someone picks up even if it is 4am and a pipe just burst" },
    { stat: "Every Caller Screened", label: "Nothing gets booked without checking how urgent it actually is" },
    { stat: "Fast to Set Up", label: "Running within minutes, no need to touch your existing number" },
  ],

  photo: {
    src: "/industries/plumberagent-900.webp",
    srcSet: "/industries/plumberagent-480.webp 480w, /industries/plumberagent-900.webp 900w",
    alt: "Plumber on a service call",
  },
  callTypes: [
    {
      title: "Genuine Emergencies Get Fast Tracked",
      body:
        "Water pouring through a ceiling is nothing like a dripping tap that can wait until Thursday, and mixing them up costs you trust. Callacy catches the panic in a caller's voice, pulls the address and what is happening, and gets it in front of you straight away.",
      tag: "Voice · Emergency",
      caller: "Water is coming through my kitchen ceiling and it is getting worse by the minute.",
      agent: "Stay calm, we will get someone to you. Let me confirm the address and mark this urgent so you are seen immediately.",
      outcome: "Emergency pushed to you right away",
      detail: "Same-day · backed up with a text and a call",
    },
    {
      title: "Nights and Weekends Are Covered Too",
      body:
        "Pipes do not care what day it is, and plenty of plumbing emergencies happen well after you have gone home. Callacy stays on, tells the true emergencies apart from things that can wait, and books in work while you are off the clock.",
      tag: "Voice · Saturday night",
      caller: "The drain has been slow for a while and now it has clogged completely.",
      agent: "The office is closed, but I can take the details and reserve the next available slot for you.",
      outcome: "Confirmation texted over",
      detail: "Filed as a routine drain job",
    },
    {
      title: "The Full Picture Before You Even Arrive",
      body:
        "Rather than showing up blind, your team gets the fixture type, what the customer is seeing, and how to access the property, gathered through a normal back and forth, not a checklist that feels robotic.",
      tag: "Voice · Intake",
      caller: "The hot water system has stopped working completely and it is leaking from the base.",
      agent: "So the hot water system is down and leaking at the base. Let me take the access details and book a visit.",
      outcome: "Job logged as water heater failure with a leak",
      detail: "Technician visit scheduled",
    },
    {
      title: "Time Wasters and Out of Area Calls Get Screened Out",
      body:
        "Your office answers the same questions on repeat, do you fix this, do you cover that suburb, what does a call out cost. Callacy handles that conversation itself and turns away anything outside where you actually work.",
      tag: "Voice · Screening",
      caller: "I am out past the far side of town. Is that somewhere you cover?",
      agent: "That is outside our coverage area, so I will not book something that will not happen. Here is who can help where you are.",
      outcome: "Marked as out of area",
      detail: "Calendar slot never touched",
    },
  ],

  results: [
    { stat: "24/7", label: "Every hour covered, including the middle of the night" },
    { stat: "100%", label: "Every caller gets checked before a booking ever happens" },
    { stat: "Hands Free", label: "Runs start to finish without you doing any of the admin" },
    { stat: "Zero", label: "Calls left sitting unanswered in voicemail" },
  ],
  proof: {
    eyebrow: "A Receptionist's Coverage, None of the Payroll Cost",
    heading: "Get Full Phone Coverage Without Adding Staff",
    body:
      "Hiring someone purely to answer the phone rarely makes sense for a plumbing business, so calls get missed while you are under a house or up to your elbows in a job. Callacy answers instantly regardless of how many jobs you already have running that day.",
    rows: [
      ["Calls answered straight away", "Every single one"],
      ["Calls sent to voicemail", "None at all"],
      ["Time it takes to get going", "Under 5 minutes"],
    ],
    cta: "Check Out Pricing",
  },

  integrationsBody:
    "Callacy links up with whatever calendar you already run your business on, so there is no extra software to figure out. As soon as a call ends, the customer gets a confirmation text and you get the full job notes in your inbox within seconds.",
  integrations: ["ServiceM8", "Jobber", "Housecall Pro", "Google Calendar", "HubSpot", "Zapier"],

  trust: [
    "Answers calls every day of the year without exception",
    "Your existing number stays exactly the same, calls just forward through",
    "Every conversation gets recorded, transcribed, and summarized automatically",
    "Encryption protects data during the call and after it is stored",
    "No contract keeping you tied down, leave whenever suits you",
  ],

  faqs: [
    { question: "Does it handle anything besides phone calls?", answer: "It covers calls, website chat, and text messages together, so your plumbing business is not running separate tools for each." },
    { question: "What if someone calls about an actual flood or burst pipe?", answer: "It gets flagged the instant the call comes in and routed to whoever is on call, not left waiting in a voicemail inbox." },
    { question: "I am not confident with technology, will setup be difficult?", answer: "No, it only takes a few minutes and your plumbing business keeps the same phone number the whole time." },
    { question: "Can it sound like my business instead of a generic voice?", answer: "Yes, how it talks can be adjusted so it matches the way your plumbing business already speaks to customers." },
    { question: "Will jobs show up in my calendar on their own, or do I add them?", answer: "They go straight into whichever calendar you already use, nothing needs to be entered by hand afterward." },
    { question: "Can it tell if a caller is outside the area I actually service?", answer: "Yes, it checks location and job fit before booking anything, so you are not sending a truck out for nothing." },
    { question: "Is customer data safe when an AI is the one answering?", answer: "Yes, everything stays encrypted during the call and once it is stored, matching what a live receptionist would offer." },
    { question: "Does trying it out mean I am locked into a contract?", answer: "No, there is no contract at all, you can stop using it any time it stops making sense for your business." },
  ],

  cta: {
    heading: { lead: "Stop Watching Plumbing Jobs Go to Whoever", accent: "Answers", tail: "First" },
    body: "Setup takes a few minutes, your number does not change, and there is no penalty for walking away later.",
  },
  related: [
    ["Physiotherapist", "/industries/physiotherapist"],
    ["Mechanic Shop", "/industries/mechanic-shop"],
    ["Car Dealership", "/industries/car-dealership"],
    ["Medical Clinic", "/industries/medical-clinic"],
    ["Tire Shop", "/industries/tire-shop-owner"],
  ],
};
