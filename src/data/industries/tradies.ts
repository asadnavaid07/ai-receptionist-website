import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const tradiesConfig: IndustryConfig = {
  seo: {
    title: "AI Receptionist for Tradies | Never Miss a Job Call Again | Callacy",
    description:
      "Callacy answers every call for your trade business, day or night, sorts urgent jobs, then books work into your calendar. Keep your number, cancel any time.",
    canonical: "https://callacy.com/industries/tradies",
    service: { name: "Tradies", ratingValue: "4.8", reviewCount: "364" },
  },
  badge: "Callacy AI receptionist for tradies",
  h1: { lead: "Turn Every Missed Call Into a", accent: "Booked", tail: "Job With Callacy" },
  heroBody:
    "You are up a ladder or under a sink, and the phone keeps ringing. Callacy answers it for you, just like a real receptionist would. It talks to the customer, finds out what they need, notes down the details, and books the job on your calendar before you even check your phone.",
  heroHighlight:
    "Someone always answers first and wins the job. Make sure that someone is you, every time, day or night.",
  heroFine: "Keep your same number. Set up in a few minutes. Cancel whenever, no strings attached.",
  buttons: { primary: "Try It Free", secondary: "See How It Works", talk: "Talk to Us" },
  sections: {
    callTypes: { lead: "No Matter What the Call Is About,", accent: "Callacy", tail: "Knows What To Do" },
    results: { lead: "The Numbers", accent: "Tell", tail: "the Story" },
    integrationsEyebrow: "Bookings Land Right Where You Already Look",
    integrations: { lead: "No New App to Check, It Just Goes Into Your", accent: "Calendar" },
    toolsLabel: "Plays Nice With the Tools You Already Run",
    trustEyebrow: "Built to Show Up When It Counts",
    trust: { lead: "Reliable When It", accent: "Actually", tail: "Matters" },
    securityCta: "Learn More About Security",
  },
  duringCall: [
    "Appointment booked straight onto your calendar",
    "Customer gets a confirmation text right away",
    "Job details and urgency level saved automatically",
    "Call summary lands in your email as soon as the call ends",
  ],
  certs: ["SOC 2 Type II", "GDPR Compliant", "End to End Encrypted"],

  missed: {
    heading: { lead: "Here Is What a Missed Call", accent: "Really", tail: "Costs You" },
    body:
      "Think about it from the customer's side. Their pipe just burst or their power just cut out. They are not going to sit around waiting for a callback, they are going to scroll to the next name on the list. If you are elbow deep in a job and cannot grab the phone, that call just went to someone else.",
    punch: "It is not just a missed ring. It is a job you will never know you lost.",
  },
  dayOne: [
    { stat: "Answers Round the Clock", label: "Calls get picked up any time, even 2am on a Sunday" },
    { stat: "Nothing Slips Through", label: "Every caller gets checked for urgency before anything lands on your schedule" },
    { stat: "Ready in Minutes", label: "No tech headache, get it running fast without changing your number" },
  ],

  photo: {
    src: "/industries/tradiesagent-900.webp",
    srcSet: "/industries/tradiesagent-480.webp 480w, /industries/tradiesagent-900.webp 900w",
    alt: "Tradesperson on a job",
  },
  callTypes: [
    {
      title: "Urgent Work Triaged, Day or Night",
      body:
        "Treating an emergency like a routine quote request puts your reputation on the line. Callacy checks every caller for urgency the second the phone rings, grabs the job details and the location, and flags the real emergencies straight to you.",
      tag: "Voice · Emergency",
      caller: "Something has gone badly wrong here and I need someone out today, not next week.",
      agent: "Do not worry, let us get you sorted. Tell me what has happened and I will flag this as urgent so help gets sent your way.",
      outcome: "Emergency flagged to the owner",
      detail: "Urgent · same-day · SMS and call sent right away",
    },
    {
      title: "After-Hours and Weekend Cover",
      body:
        "Most calls come in outside business hours, exactly when your competitors let it go to voicemail. Callacy answers every one of them, sorts the urgent ones from the routine ones, and books the work in while you sleep.",
      tag: "Voice · After hours",
      caller: "I spotted your van on the street today. Can you quote a job for me?",
      agent: "We are closed right now, but I can still take the details and book you in for the first slot tomorrow.",
      outcome: "Booking link texted",
      detail: "Logged as a routine quote visit",
    },
    {
      title: "Job Details Captured Before You Quote",
      body:
        "Callacy collects the job type, the property, access details, and the timeline, without ever sounding like a script. That means you can price the job properly instead of guessing off a two-line message.",
      tag: "Voice · Intake",
      caller: "It is a rear extension needing a full fit-out, and the site access is pretty tight.",
      agent: "So that is a rear extension, full fit-out, with tight site access. Let me take the address and book a site visit.",
      outcome: "Job details captured",
      detail: "Extension · full fit-out · site visit booked",
    },
    {
      title: "Filtering Out the Work That Is Not a Fit",
      body:
        "Your team answers the same handful of questions dozens of times a day, service area, pricing, availability. Callacy handles all of that and turns away jobs outside your area instead of cluttering your calendar with work you would just have to cancel later.",
      tag: "Voice · Screening",
      caller: "Do you cover out past the ring road? It is about an hour from you.",
      agent: "That area is not covered, so I will not waste your time booking something we cannot do. Here is someone who can help.",
      outcome: "Marked out of area, no slot taken",
      detail: "Calendar stays clear",
    },
  ],

  results: [
    { stat: "24/7", label: "Answered around the clock, nights and weekends included" },
    { stat: "100%", label: "Every call gets screened before it ever touches your calendar" },
    { stat: "End to End", label: "From the first ring to a booked job, no extra steps for you" },
    { stat: "Zero", label: "Calls left sitting in voicemail" },
  ],
  proof: {
    eyebrow: "A Front Desk Without the Salary",
    heading: "All the Coverage of a Receptionist, None of the Payroll",
    body:
      "Most tradies cannot justify hiring someone just to sit by the phone all day. So calls stack up while you are up a ladder or under a sink. Callacy takes every single call the second it comes in, no matter how packed your day already is.",
    rows: [
      ["Calls picked up on the first ring", "Every time"],
      ["Calls sent to voicemail", "Not one"],
      ["Time to get set up", "Under 5 minutes"],
    ],
    cta: "See Plans and Pricing",
  },

  integrationsBody:
    "Callacy plugs into the calendar you are already using, so there is nothing new to learn. The moment a call wraps up, the customer gets a confirmation text and the full details show up in your inbox, ready to go.",
  integrations: ["ServiceM8", "Jobber", "Housecall Pro", "Google Calendar", "HubSpot", "Zapier"],

  trust: [
    "Answers every call, day or night, no downtime, no excuses",
    "Your current number stays yours, calls just forward when you cannot get to them",
    "Every call gets recorded, transcribed, and summarized so you have it on file",
    "Call data is encrypted while it happens and after, so customer info stays safe",
    "No lock in contracts, walk away any time you want",
  ],

  faqs: [
    { question: "Does it only answer calls, or can it do more than that?", answer: "It handles calls, website chat, texts, and outbound calling too, all from one system built for tradies." },
    { question: "What happens if someone calls with a real emergency, like a burst pipe or the power is out?", answer: "It flags it straight away and sends it to you or whoever is on call, so no tradie misses an emergency job sitting in voicemail." },
    { question: "I am not great with tech, is this going to be a pain to set up?", answer: "Not really. It takes a few minutes and you keep your same business number, easy enough for any tradie to get going." },
    { question: "Will it sound like some robot, or can it actually sound like my business?", answer: "You can shape how it talks, so it sounds like your trade business, not a script." },
    { question: "Do I still have to write down the job myself, or does it go in my calendar?", answer: "It books straight into your existing calendar, Google Calendar, ServiceM8, Jobber, or Housecall Pro, tools most tradies already use." },
    { question: "Can it tell a real job apart from someone out of my area or just wasting time?", answer: "Yes, it checks location and fit before booking anything, so tradies do not waste a trip on jobs outside their patch." },
    { question: "Is it actually safe having an AI take customer details over the phone?", answer: "Yes. Everything is encrypted, on the call and once it is stored, so customer trust in your trade business stays intact." },
    { question: "Am I locked into anything if I give it a go?", answer: "No, you can stop using it whenever you want, no contract holding your trade business back." },
  ],

  cta: {
    heading: { lead: "Ready to Stop Losing Jobs to Calls You Never Even", accent: "Heard", tail: "Ring?" },
    body: "Takes less than five minutes to set up. Keep the number your customers already know. Cancel whenever, no hard feelings.",
  },
  related: [
    ["HVAC", "/industries/hvac"],
    ["Plumbing", "/industries/plumbing"],
    ["Dental", "/industries/dental"],
    ["Roofing", "/industries/roofing"],
    ["Law Firm", "/industries/law-firm"],
  ],
};
