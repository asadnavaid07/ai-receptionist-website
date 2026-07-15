export const timelineSteps = [
  { id: 1, title: "Connect Your Number", description: "Forward your existing business line or activate a new Callacy number without changing how customers reach you.", icon: "Phone", illustrationType: "connect" },
  { id: 2, title: "Callacy Answers Naturally", description: "Your AI receptionist answers on the first ring and speaks using your business knowledge, tone, and rules.", icon: "Sparkles", illustrationType: "voice" },
  { id: 3, title: "Qualify and Book", description: "Callacy gathers the right details, checks live availability, and books the customer directly into your calendar.", icon: "Calendar", illustrationType: "qualify" },
  { id: 4, title: "Receive Instant Updates", description: "Your team receives a structured summary, transcript, and every completed action as soon as the call ends.", icon: "Bell", illustrationType: "updates" },
];

export const featureCards = [
  { id: "answering", icon: "PhoneIncoming", title: "24/7 Call Answering", description: "Every caller gets an immediate, helpful response, including after hours and during busy periods.", badge: "RING 1" },
  { id: "conversations", icon: "MessageSquare", title: "Natural Conversations", description: "Callacy understands intent, interruptions, questions, and the urgency behind a customer's request.", badge: "LOW LATENCY" },
  { id: "booking", icon: "Calendar", title: "Automatic Booking", description: "Appointments are booked against real-time availability in your connected calendar or job system.", badge: "LIVE SYNC" },
  { id: "summaries", icon: "FileText", title: "Instant Call Summaries", description: "Get caller details, outcomes, next actions, and complete transcripts without listening to voicemail.", badge: "AUTO SEND" },
];

export const industryCards = [
  { id: "plumbing", name: "Plumbing", icon: "Wrench", prompt: "My water heater is leaking and the basement is flooding.", response: "I can help arrange an urgent plumber. Is the water supply turned off, and what is the service address?", summary: "Emergency water-heater leak. Address and access details captured. Priority dispatch requested." },
  { id: "hvac", name: "HVAC", icon: "Flame", prompt: "Our heating stopped working and it is very cold inside.", response: "I’ll check the earliest emergency appointment. Is the system showing an error code or making an unusual sound?", summary: "No-heat emergency qualified. Equipment symptoms captured. Same-day slot checked." },
  { id: "electrical", name: "Electrical", icon: "Zap", prompt: "Half the outlets in my kitchen have stopped working.", response: "I can arrange an electrician. Before we book, do you notice any burning smell, heat, or sparking?", summary: "Electrical fault screened for immediate safety risk. Service booking initiated." },
  { id: "healthcare", name: "Healthcare", icon: "HeartPulse", prompt: "I need to schedule a new patient appointment next week.", response: "Certainly. I’ll collect a few details and find the next suitable new-patient appointment.", summary: "New patient intake captured. Appointment availability checked and confirmation prepared." },
  { id: "legal", name: "Legal", icon: "Briefcase", prompt: "I would like to speak with someone about a contract dispute.", response: "I can collect the key details for the legal team. Is there an upcoming deadline connected to the dispute?", summary: "Contract-dispute lead qualified. Deadline, parties, and contact details captured." },
  { id: "locksmith", name: "Locksmith", icon: "Key", prompt: "I’m locked out of my house and my keys are inside.", response: "I can dispatch our nearest locksmith. Can you confirm your address and the best number to reach you on?", summary: "Residential lockout emergency. Address and callback number captured. Nearest locksmith dispatched." },
  { id: "roofing", name: "Roofing", icon: "Home", prompt: "Some shingles blew off in the storm and my ceiling is damp.", response: "Storm damage can spread quickly, so let’s get an inspector out. Are you free tomorrow morning or afternoon?", summary: "Storm-damage roof inspection request. Damage details captured. Inspection appointment scheduled." },
  { id: "realestate", name: "Real Estate", icon: "Building", prompt: "I’m calling about the listing on Maple Avenue. Is it still available?", response: "Yes, it’s still active. I can arrange a private tour. Would this weekend suit you better in the morning or afternoon?", summary: "Buyer lead for Maple Avenue listing. Availability confirmed. Private showing scheduled." },
  { id: "salon", name: "Salon & Spa", icon: "Scissors", prompt: "Do you have any openings for a cut and colour this Saturday?", response: "Let me check the stylist’s schedule. Yes, there’s an afternoon slot on Saturday, shall I book it for you?", summary: "Cut & colour appointment booked. Stylist and time confirmed. SMS confirmation sent." },
  { id: "smallbiz", name: "Small Business", icon: "Activity", prompt: "What are your hours, and do you offer discounts on bulk orders?", response: "We’re open weekdays 9 to 6, and yes, we have bulk pricing tiers. What’s the best email to send our catalogue to?", summary: "General enquiry and sales lead. Hours provided. Email captured for bulk-order catalogue." },
];

export const faqItems = [
  { id: 1, question: "Can I keep my existing phone number?", answer: "Yes. Forward your current number to Callacy or use a new number. Customers can keep calling the number they already know." },
  { id: 2, question: "How long does setup take?", answer: "Most businesses can configure and test their AI receptionist in less than 15 minutes. Complex workflows can be added at any time." },
  { id: 3, question: "What happens when a caller needs a person?", answer: "You control the escalation rules. Callacy can transfer the call, take a detailed message, or notify a specific team member." },
  { id: 4, question: "Does Callacy work outside business hours?", answer: "Yes. It can answer around the clock, including weekends and holidays, using the availability and instructions you provide." },
];
