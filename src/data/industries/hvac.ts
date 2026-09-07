import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const hvacConfig: IndustryConfig = {
  seo: {
    title: "HVAC Company Missing Calls? Callacy Answers Them 24/7",
    description:
      "Callacy picks up every HVAC call, flags no heat and no cool emergencies right away, and books the job into your calendar, day or night, every single time.",
    canonical: "https://callacy.com/industries/hvac",
    service: { name: "HVAC", ratingValue: "4.0", reviewCount: "319" },
  },
  badge: "Callacy AI receptionist for HVAC",
  h1: { lead: "Stop Losing HVAC Jobs to Voicemail, Let", accent: "Callacy", tail: "Answer Instead" },
  heroBody:
    "You are inside a wall unit or up on a rooftop condenser, and there is no way you are grabbing that call. Callacy steps in and takes it for you. It asks the right questions, works out if it is a no heat or no cool situation, writes down what the customer told it, and has the visit sitting on your schedule before you are even back at the truck.",
  heroHighlight:
    "When a furnace dies at midnight or an AC quits in a heatwave, homeowners call the first company that picks up. Be that company.",
  heroFine: "Same phone number, same day setup, cancel any time.",
  buttons: { primary: "Try It Free", secondary: "See How It Works", talk: "Talk to Our Team" },
  sections: {
    callTypes: { lead: "Every Caller Gets Sorted the", accent: "Right", tail: "Way, Automatically" },
    results: { lead: "What Changes Once", accent: "Callacy", tail: "Is Running" },
    integrationsEyebrow: "Jobs Go Straight Into the Calendar You Already Run",
    integrations: { lead: "No Extra Software, It Books Into What You", accent: "Already", tail: "Use" },
    toolsLabel: "Connects With What You Already Use",
    trustEyebrow: "Dependable Even on Your Busiest Days",
    trust: { lead: "Built for the Days When", accent: "Everything", tail: "Is Going Wrong at Once" },
    securityCta: "See How Security Works",
  },
  duringCall: [
    "Job automatically added to your calendar",
    "Customer receives a text confirming the booking",
    "Unit details and urgency level logged for your team",
    "Full call summary emailed the moment the call wraps up",
  ],
  certs: ["SOC 2 Type II", "GDPR Compliant", "End to End Encrypted"],

  missed: {
    heading: { lead: "A Silent Phone Is a Job You Will", accent: "Never", tail: "Get Back" },
    body:
      "A homeowner with no heat in January or no AC in July is not calling to chat, they need someone there fast. If your phone rings out even once, they are already dialing the next company on the search results page. You will never know that call happened, and you will never know what it was worth.",
    punch: "That is the part that stings the most. It is not a lead you lost, it is one you never even found out about.",
  },
  dayOne: [
    { stat: "Always On", label: "Picks up at 3am, on Sundays, on holidays, whenever the call actually comes in" },
    { stat: "Nothing Gets Missed", label: "Every single caller gets checked for urgency before a slot gets booked" },
    { stat: "Live in Minutes", label: "Connects to your current number without any downtime or complicated setup" },
  ],

  photo: {
    src: "/industries/hvacagent-900.webp",
    srcSet: "/industries/hvacagent-480.webp 480w, /industries/hvacagent-900.webp 900w",
    alt: "HVAC technician on a service call",
  },
  callTypes: [
    {
      title: "Emergencies Get Spotted Immediately",
      body:
        "A no heat call in freezing weather is not the same as a routine filter check, and treating them the same way costs you customers. The moment someone calls in with a real emergency, Callacy picks up on it, pulls the location and system details, and pushes it straight to you.",
      tag: "Voice · Emergency",
      caller: "Our furnace has completely stopped and the house is getting cold fast.",
      agent: "Let us get that sorted for you. I am taking the details now and marking this urgent so it reaches the team immediately.",
      outcome: "Owner notified right away",
      detail: "Same-day emergency · confirmed by text and call",
    },
    {
      title: "Calls That Come In After Hours Still Get Answered",
      body:
        "A huge share of HVAC calls land outside the nine to five, which is exactly when most companies let it slide to voicemail. Callacy keeps working after you clock off, tells urgent calls apart from routine ones, and gets jobs on the books while you are asleep.",
      tag: "Voice · After hours",
      caller: "My AC is running but it is not cooling the house properly.",
      agent: "The office is closed for the day, but I can take everything down now and lock in the first opening tomorrow.",
      outcome: "Booking confirmation sent by text",
      detail: "Filed as a standard service call",
    },
    {
      title: "The Right Details Get Collected Before You Even Show Up",
      body:
        "Instead of turning up to guess what is wrong, your crew gets the full picture upfront, the unit type, what is going on, and how to get onto the property. Callacy pulls this out of a normal conversation, it never feels like filling out a form.",
      tag: "Voice · Intake",
      caller: "There is water pooling near the indoor unit and it has started making a rattling sound.",
      agent: "So that is water pooling by the indoor unit plus a rattle. Let me take the address and lock in a technician visit.",
      outcome: "Full job notes saved",
      detail: "Unit issue and access noted · appointment set",
    },
    {
      title: "Calls That Are Not Worth Your Time Get Filtered Out",
      body:
        "Your office fields the same repetitive questions constantly, coverage area, ballpark pricing, service plans. Callacy takes care of that on its own and politely turns away anything outside your territory, so your schedule only fills with jobs you can actually reach.",
      tag: "Voice · Screening",
      caller: "I am about ninety minutes out from you. Is that still something you cover?",
      agent: "That is too far out for us to cover properly, so I will not book a visit we cannot make. Here is who can help in your area.",
      outcome: "Logged as outside coverage zone",
      detail: "No appointment slot used up",
    },
  ],

  results: [
    { stat: "24/7", label: "Coverage that does not stop for nights, weekends, or holidays" },
    { stat: "100%", label: "Every caller gets screened before anything touches your calendar" },
    { stat: "Fully Automated", label: "From first hello to confirmed booking, no manual work on your end" },
    { stat: "Zero", label: "Voicemails piling up unanswered" },
  ],
  proof: {
    eyebrow: "Coverage Without Adding to Payroll",
    heading: "Get the Reliability of a Receptionist Without Hiring One",
    body:
      "Very few HVAC companies can afford someone whose only job is answering the phone all day. That means calls go unanswered while your crew is out on units or crawling through attics. Callacy answers instantly, whether it is your busiest week of summer or a quiet Tuesday.",
    rows: [
      ["Calls answered on the first ring", "Always"],
      ["Calls left unanswered", "Never"],
      ["Setup time required", "Under 5 minutes"],
    ],
    cta: "Compare Plans",
  },

  integrationsBody:
    "There is nothing new to learn here, Callacy connects to whatever scheduling tool your business already runs on. Once a call finishes, your customer gets a text confirming their appointment, and you get the full breakdown in your inbox within seconds.",
  integrations: ["ServiceM8", "Jobber", "Housecall Pro", "Google Calendar", "HubSpot", "Zapier"],

  trust: [
    "Live coverage every day of the year, no gaps, no exceptions",
    "Keeps your existing business number, just forwards calls when you are unavailable",
    "Every call gets logged, transcribed, and summarized automatically",
    "Encryption covers your data both while a call happens and after it is stored",
    "No contracts locking you in, leave whenever you decide to",
  ],

  faqs: [
    { question: "Is this just for phone calls, or does it cover other channels too?", answer: "It covers calls, website chat, and texting from one system, so HVAC companies are not managing separate tools for each." },
    { question: "What happens the moment a no heat or no cool emergency comes through?", answer: "It gets flagged instantly and routed to whoever is on call, instead of sitting unheard in a voicemail box." },
    { question: "I do not consider myself tech savvy, will setting this up be complicated?", answer: "No, it takes just a few minutes and your business keeps its current phone number the entire time." },
    { question: "Can I get it to sound like part of my company instead of a generic voice assistant?", answer: "Yes, the way it talks can be adjusted so it matches how your HVAC business actually communicates with customers." },
    { question: "Do jobs land in my calendar automatically, or do I still enter them myself?", answer: "They go straight into whatever calendar you already run, no manual entry needed afterward." },
    { question: "Can it recognize when a caller is outside my service area?", answer: "Yes, location and service fit are both checked before anything gets booked, so trucks are not sent out for nothing." },
    { question: "Is customer information actually protected when an AI is handling the call?", answer: "Yes, data is encrypted throughout the call and while stored, matching the same protection a live receptionist would offer." },
    { question: "If I try it out, am I stuck with a long-term commitment?", answer: "No, there is no contract, you are free to stop whenever it no longer fits your business." },
  ],

  cta: {
    heading: { lead: "Stop Handing HVAC Jobs to Whoever Answers", accent: "Before", tail: "You Do" },
    body: "Setup takes minutes, your number stays the same, and you can walk away anytime with zero hassle.",
  },
  related: [
    ["Electricians", "/industries/electrician"],
    ["Real Estate", "/industries/real-estate"],
    ["Locksmith", "/industries/locksmith"],
    ["Education", "/industries/education"],
    ["Car Wash", "/industries/car-wash"],
  ],
};
