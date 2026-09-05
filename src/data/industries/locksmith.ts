import type { IndustryConfig } from "@/components/Industry/IndustryLanding";

export const locksmithConfig: IndustryConfig = {
  seo: {
    title: "24/7 AI Phone Agent for Locksmith Businesses | Callacy",
    description:
      "Every locksmith call answered day and night, job details collected, and SMS confirmations sent instantly. Never lose an urgent customer to a missed call.",
    canonical: "https://callacy.com/industries/locksmith",
    service: { name: "Locksmith", ratingValue: "4.8", reviewCount: "197" },
  },
  badge: "Callacy AI receptionist for locksmiths",
  h1: { lead: "Turn lockouts into", accent: "booked", tail: "callouts" },
  heroBody:
    "When you are already on a job, your AI receptionist answers the call, tells a lockout from a lock change, captures the address and the door type, and books the callout. You get qualified work, not voicemails.",
  heroFine: "Keep your number. Set up in under 5 minutes. Cancel anytime.",

  missed: {
    heading: { lead: "The", accent: "real", tail: "cost of a missed call" },
    body:
      "Someone locked out at midnight is not going to leave a voicemail and wait. They are standing in the cold with their phone, and they will call the next locksmith on the list within thirty seconds. By the time you are off the current job, that callout is gone.",
    punch: "Every missed call is a callout that goes somewhere else.",
  },
  dayOne: [
    { stat: "24/7", label: "calls answered, even mid-job" },
    { stat: "Every call", label: "screened for a lockout or a break-in" },
    { stat: "< 5 min", label: "to set up, keeping your existing number" },
  ],

  photo: {
    src: "/industries/locksmithagent-900.webp",
    srcSet: "/industries/locksmithagent-480.webp 480w, /industries/locksmithagent-900.webp 900w",
    alt: "Locksmith on a callout",
  },
  callTypes: [
    {
      title: "Lockouts and break-ins triaged first",
      body:
        "A lockout at 2am and a quote for new door furniture are not the same call. Callacy screens every caller for urgency the moment they ring, captures the address and the lock type, and flags true emergencies to you instantly.",
      tag: "Voice · Emergency",
      caller: "I am locked out of my flat, it is freezing and I have no spare key anywhere.",
      agent: "Let us get someone to you. Can I take the address and confirm it is a standard Yale? I am flagging this as urgent now.",
      outcome: "Emergency flagged to owner",
      detail: "Lockout · residential · SMS + call sent",
    },
    {
      title: "After-hours and overnight cover",
      body:
        "Lockouts happen at night, which is precisely when a voicemail box costs you the job. Callacy answers every one, sorts urgent from routine, and gets the details to you while the caller is still on the line.",
      tag: "Voice · 1:15 AM",
      caller: "We have had a break-in and the back door will not lock. Can someone come now?",
      agent: "I am sorry, that is a horrible thing to come home to. I am escalating this as an emergency and getting a locksmith to you now.",
      outcome: "Emergency flagged to owner",
      detail: "Break-in · door insecure · SMS + call sent",
    },
    {
      title: "Lock and door details captured",
      body:
        "The AI collects the door type, the lock make, whether it is uPVC or timber and the access details without ever sounding scripted, so you arrive with the right cylinder rather than a second trip to the van.",
      tag: "Voice · Intake",
      caller: "It is a uPVC back door, the handle lifts but the key will not turn.",
      agent: "That sounds like the gearbox rather than the cylinder. Let me take the address and book a locksmith out to you.",
      outcome: "Job details captured",
      detail: "uPVC · suspected gearbox · callout booked",
    },
    {
      title: "Booking straight into your calendar",
      body:
        "Callers book directly into your calendar during the call. No callbacks, no double bookings, and nobody re-typing a job into the system after the fact.",
      tag: "Voice · Booking",
      caller: "I want the locks changed on a rental before a new tenant moves in on Monday.",
      agent: "I have Saturday at 11:00 AM open. I will put you down and text you a confirmation right now.",
      outcome: "Appointment booked",
      detail: "Sat 11:00 AM · lock change · confirmation sent",
    },
  ],

  results: [
    { stat: "24/7", label: "every call answered, days, nights and weekends" },
    { stat: "Every call", label: "screened for a lockout or a break-in" },
    { stat: "End-to-end", label: "from the first ring to a booked callout" },
    { stat: "Zero", label: "callers sent to voicemail" },
  ],
  proof: {
    eyebrow: "Why locksmiths switch",
    heading: "Night work without sleeping next to the phone",
    body:
      "Emergency locksmithing is a night trade, and the calls arrive when nobody is at a desk. Callacy answers all of them and wakes you only for the ones worth waking for.",
    rows: [
      ["Calls answered on the first ring", "Every one"],
      ["Callers sent to voicemail", "Zero"],
      ["Time to set up, keeping your number", "< 5 min"],
    ],
  },

  integrationsBody:
    "Callacy books into the calendar you already run, texts the caller a confirmation, and sends every call summary to your inbox. No new systems to learn. No double entry.",
  integrations: ["Jobber", "Housecall Pro", "ServiceM8", "Google Calendar", "HubSpot", "Zapier"],

  faqs: [
    { question: "Can Callacy book jobs directly into my scheduling system?", answer: "Yes. Callacy connects with the most widely used locksmith job management tools. Every booking is automatically added to your schedule, and both you and the customer receive a confirmation straight away. If you use a custom system, the API connection is straightforward and needs no coding on your end." },
    { question: "How are urgent emergency locksmith calls handled?", answer: "Callacy is trained to pick up on urgency in natural conversation, recognising language linked to lockouts, break-ins, and security failures. When it spots a high-priority situation, it flags the call immediately and sends your on-call technician a text alert with the caller's details, address, and job type so nothing is delayed." },
    { question: "Is customer information kept secure?", answer: "All customer data, including names, addresses, and call recordings, is encrypted and stored in full compliance with data protection regulations. We never share your information with any third party, and you retain complete ownership of every record the platform generates on your behalf." },
    { question: "How does it handle after-hours calls?", answer: "After-hours calls are handled exactly the same way as daytime calls. Callacy answers, collects the job details, and either books the work into the next available slot or escalates it as urgent to your on-call technician, depending on the routing rules you have set. You configure it once, and the system handles everything from there." },
    { question: "Can calls be routed to specific staff members?", answer: "Yes. You can configure routing rules based on job type, the caller's location, time of day, or which technician is available at that moment. Commercial jobs go to your senior tech, residential lockouts go to whoever is closest, and overnight calls go to your designated on-call person. All rules are easy to update from the dashboard whenever your team changes." },
  ],

  cta: {
    heading: { lead: "Ready to stop losing midnight callouts to", accent: "missed", tail: "calls?" },
    body: "Set up in under 5 minutes. Keep your number. Cancel anytime.",
  },
  related: [
    ["AI receptionist", "/solutions/ai-receptionist"],
    ["Smart scheduling", "/solutions/smart-scheduling"],
    ["Tradies", "/industries/tradies"],
    ["Automotive", "/industries/automotive"],
    ["Pricing", "/pricing"],
  ],
};
