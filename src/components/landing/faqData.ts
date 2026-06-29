export const FAQ_CATEGORIES = [
  {
    label: "AI Calling",
    icon: "📞",
    items: [
       {
    question: "Will my customers know they're talking to AI?",
    answer:
      "Most don't. Callacy sounds natural, with proper conversational flow and an Aussie accent if you want one. If you'd rather be upfront, you can have it introduce itself as your virtual assistant.",
  },
  {
    question: "What if a caller wants a real person?",
    answer:
      "It transfers them live, mid-call, with no awkward hold. Your team picks up with the customer's name and what they've already said on screen. You set the rules for when transfers happen, and Callacy makes the call in real time.",
  },
  {
    question: "Can I keep my existing phone number?",
    answer:
      "Yes. Landline, mobile, or 1300, you port it across or just forward it. Most operators have Callacy answering their existing number within twenty minutes of signing up.",
  },
  {
    question: "How long does setup actually take?",
    answer:
      "About forty-five minutes from sign-up to live calls. Pick a template, type a few specifics in plain English, choose a voice, test it yourself. No code, no developer, no three-week onboarding.",
  },
  {
    question: "What if Callacy doesn't know an answer?",
    answer:
      "It takes a detailed message, books a callback, and pings the right person on your team with full context. Callers never hit a dead end, and Callacy gets sharper at handling the same questions over time.",
  },
  {
    question: "Is this overkill for a small business?",
    answer:
      "Solo operators get the most out of it. The Pay As You Go plan has no monthly commitment, so you only pay for minutes you actually use. Most sole traders break even after the second job they would've otherwise missed.",
  },
    ],
  },
  {
    label: "Automation",
    icon: "⚙️",
    items: [
      {
        question: "What is the Automation Engine?",
        answer: "The Callacy Automation Engine is an event-driven workflow system that runs actions automatically based on triggers. When a call ends, a form is submitted, or a condition is met, the engine fires rules — sending follow-ups, updating records, triggering outbound calls, and more — without any manual effort.",
      },
      {
        question: "What is Custom Workflow Automation?",
        answer: "Custom Workflow Automation lets you build multi-step business workflows using natural language. Just describe what you want — 'Call all leads from last week every Monday at 9 AM, then send a follow-up SMS if no answer' — and Callacy compiles it into a live, executable workflow. No coding required.",
      },
      {
        question: "How does the Smart Prompt Generator work?",
        answer: "The Smart Prompt Generator analyses your business type, industry, and goals, then auto-generates a fully structured AI agent prompt for you. It uses a 9-section architecture covering persona, tasks, tone, escalation rules, and more — so your agent is production-ready out of the box.",
      },
      {
        question: "Can workflows be scheduled to run automatically?",
        answer: "Yes. Callacy's NL Workflow Scheduler supports one-time scheduled runs and recurring schedules (daily, weekdays, weekly, monthly) with full timezone support. Workflows fire automatically in the background — no manual triggering needed.",
      },
      {
        question: "What is the AI Business Assistant?",
        answer: "The AI Business Assistant is a chat-based interface inside your dashboard that helps you set up and manage your business using plain language. Ask it to create agents, configure workflows, update pricing, draft prompts, or pull reports — it handles the work for you using tool-calling AI.",
      },
    ],
  },
  {
    label: "Business Features",
    icon: "💼",
    items: [
      {
        question: "How does Automated Appointment Booking work?",
        answer: "Callacy's AI agent can book, reschedule, and cancel appointments during live phone calls. It checks real-time availability, confirms slots with callers verbally, and syncs directly to your calendar — no human needed. Callers simply say when they're available and the AI handles the rest.",
      },
      {
        question: "What is the Quote Automation feature?",
        answer: "Quote Automation lets your AI agent generate accurate price quotes during a call. The agent gathers job details from the caller, applies your pricing rules, and delivers a quote verbally — or sends it via SMS or email immediately after the call. Quotes can be approved, revised, or converted to invoices automatically.",
      },
      {
        question: "How does Invoice Automation work?",
        answer: "Callacy can automatically generate and send invoices after a job is completed, a quote is accepted, or a trigger condition is met. Invoices are created from your pricing rules, branded with your business details, and dispatched via email with a payment link — reducing manual admin to zero.",
      },
      {
        question: "What is the Pricing Engine?",
        answer: "The Pricing Engine stores your service rates, labour costs, and business rules in a structured format your AI agent can access in real time during calls. It supports tiered pricing, conditional rates, add-ons, and discounts — so your AI always quotes accurately based on your actual pricing.",
      },
      {
        question: "Can Callacy handle CRM and customer management?",
        answer: "Yes. Callacy includes a built-in CRM that tracks every customer interaction, call history, quotes, invoices, and appointments. Customer records are created and updated automatically from call data, so your team always has full context without manual data entry.",
      },
    ],
  },
  {
    label: "Pricing & Setup",
    icon: "🚀",
    items: [
      {
        question: "How long does setup take?",
        answer: "Most businesses are up and running within 30 minutes. Create your AI agent using the Smart Prompt Generator, connect your phone number, and configure your workflows. Templates for common industries speed up the process even further.",
      },
      {
        question: "Is there a free trial?",
        answer: "Yes. Every new account starts with free trial minutes so you can experience Callacy's full call quality before committing. ",
      },
      {
        question: "How does billing work for calls?",
        answer: "Callacy uses a minute-first billing model. You're charged per minute of actual call time. Subscription plans include a monthly minute allocation, and additional minutes are billed at a per-minute rate. There are no setup fees or per-call charges on top.",
      },
      {
        question: "Is my data secure?",
        answer: "Absolutely. We use enterprise-grade AES-256-GCM encryption for all stored credentials, and all calls and transcripts are secured in transit and at rest. HIPAA-compliant options are available for healthcare providers. You have full control over data retention policies.",
      },
      {
        question: "Do you support white-label and agency accounts?",
        answer: "Yes. Callacy is built for agencies. You can white-label the entire platform with your own branding, manage multiple client accounts from a single dashboard, set custom pricing for your clients, and offer the full Callacy feature set under your own brand.",
      },
    ],
  },
];

export const usFAQ_CATEGORIES = [
  {
    label: "AI Calling",
    icon: "📞",
    items: [
      {
        question: "How does Callacy handle incoming calls?",
        answer: "The moment your line rings, Callacy picks up. It greets the caller in a natural voice, listens carefully, works out what they actually need, and takes the right action, booking, answering, routing, or escalating. There is no hold music, no press-one-for-this, no maze. Just a conversation that goes somewhere useful.",
      },
      {
        question: "How natural does the voice actually sound?",
        answer: "Natural enough that most callers never think to ask. Callacy voices are built on real human speech patterns. The tone adjusts based on context. It responds the way a sharp, experienced receptionist would, not the way a recorded script reads. The fastest way to know is to use the live demo at the top of this page. You will hear it in under 30 seconds.",
      },
      {
        question: "What happens if the AI cannot handle something?",
        answer: "It recognizes the limit and escalates cleanly. The call transfers to a live person on your team, with full context already shared, so nobody starts cold. The caller never experiences a jarring handoff or a moment of silence.",
      },
      {
        question: "Can a human jump into a live call?",
        answer: " Yes, at any point. Your team can monitor active calls and step in whenever they want. The caller does not notice a thing. Callacy holds its position until someone takes over.",
      },
      {
        question: "Can I keep my existing phone number?",
        answer: "Yes. Port your current business number across in a few minutes, or use the free number that comes with every plan. Either way, you are live and answering fast.",
      },
      {
        question: "Is this only for large businesses? ",
        answer: "Not at all. Callacy works just as well for a solo operator running a handful of calls a day as it does for an enterprise team fielding thousands. The setup is the same. The price scales with your actual usage",
      },
    ],
  },
  {
    label: "Automation",
    icon: "⚙️",
    items: [
      {
        question: "What is the Automation Engine?",
        answer: "The Callacy Automation Engine is an event-driven workflow system that runs actions automatically based on triggers. When a call ends, a form is submitted, or a condition is met, the engine fires rules — sending follow-ups, updating records, triggering outbound calls, and more — without any manual effort.",
      },
      {
        question: "What is Custom Workflow Automation?",
        answer: "Custom Workflow Automation lets you build multi-step business workflows using natural language. Just describe what you want — 'Call all leads from last week every Monday at 9 AM, then send a follow-up SMS if no answer' — and Callacy compiles it into a live, executable workflow. No coding required.",
      },
      {
        question: "How does the Smart Prompt Generator work?",
        answer: "The Smart Prompt Generator analyses your business type, industry, and goals, then auto-generates a fully structured AI agent prompt for you. It uses a 9-section architecture covering persona, tasks, tone, escalation rules, and more — so your agent is production-ready out of the box.",
      },
      {
        question: "Can workflows be scheduled to run automatically?",
        answer: "Yes. Callacy's NL Workflow Scheduler supports one-time scheduled runs and recurring schedules (daily, weekdays, weekly, monthly) with full timezone support. Workflows fire automatically in the background — no manual triggering needed.",
      },
      {
        question: "What is the AI Business Assistant?",
        answer: "The AI Business Assistant is a chat-based interface inside your dashboard that helps you set up and manage your business using plain language. Ask it to create agents, configure workflows, update pricing, draft prompts, or pull reports — it handles the work for you using tool-calling AI.",
      },
    ],
  },
  {
    label: "Business Features",
    icon: "💼",
    items: [
      {
        question: "How does Automated Appointment Booking work?",
        answer: "Callacy's AI agent can book, reschedule, and cancel appointments during live phone calls. It checks real-time availability, confirms slots with callers verbally, and syncs directly to your calendar — no human needed. Callers simply say when they're available and the AI handles the rest.",
      },
      {
        question: "What is the Quote Automation feature?",
        answer: "Quote Automation lets your AI agent generate accurate price quotes during a call. The agent gathers job details from the caller, applies your pricing rules, and delivers a quote verbally — or sends it via SMS or email immediately after the call. Quotes can be approved, revised, or converted to invoices automatically.",
      },
      {
        question: "How does Invoice Automation work?",
        answer: "Callacy can automatically generate and send invoices after a job is completed, a quote is accepted, or a trigger condition is met. Invoices are created from your pricing rules, branded with your business details, and dispatched via email with a payment link — reducing manual admin to zero.",
      },
      {
        question: "What is the Pricing Engine?",
        answer: "The Pricing Engine stores your service rates, labour costs, and business rules in a structured format your AI agent can access in real time during calls. It supports tiered pricing, conditional rates, add-ons, and discounts — so your AI always quotes accurately based on your actual pricing.",
      },
      {
        question: "Can Callacy handle CRM and customer management?",
        answer: "Yes. Callacy includes a built-in CRM that tracks every customer interaction, call history, quotes, invoices, and appointments. Customer records are created and updated automatically from call data, so your team always has full context without manual data entry.",
      },
    ],
  },
  {
    label: "Pricing & Setup",
    icon: "🚀",
    items: [
      {
        question: "How long does setup take?",
        answer: "Most businesses are up and running within 30 minutes. Create your AI agent using the Smart Prompt Generator, connect your phone number, and configure your workflows. Templates for common industries speed up the process even further.",
      },
      {
        question: "Is there a free trial?",
        answer: "Yes. Every new account starts with free trial minutes so you can experience Callacy's full call quality before committing.",
      },
      {
        question: "How does billing work for calls?",
        answer: "Callacy uses a minute-first billing model. You're charged per minute of actual call time. Subscription plans include a monthly minute allocation, and additional minutes are billed at a per-minute rate. There are no setup fees or per-call charges on top.",
      },
      {
        question: "Is my data secure?",
        answer: "Absolutely. We use enterprise-grade AES-256-GCM encryption for all stored credentials, and all calls and transcripts are secured in transit and at rest. HIPAA-compliant options are available for healthcare providers. You have full control over data retention policies.",
      },
      {
        question: "Do you support white-label and agency accounts?",
        answer: "Yes. Callacy is built for agencies. You can white-label the entire platform with your own branding, manage multiple client accounts from a single dashboard, set custom pricing for your clients, and offer the full Callacy feature set under your own brand.",
      },
    ],
  },
];

export const ukFAQ_CATEGORIES = [
  {
    label: "AI Calling",
    icon: "📞",
    items: [
      {
        question: "How does Callacy handle incoming calls?",
        answer: "The moment your line rings, Callacy picks up. It greets the caller in a natural-sounding voice, listens properly, works out what they actually need, and takes the right action: booking, answering, routing, or escalating. No hold music, no \"press 1 for this,\" no maze to get through.",
      },
      {
        question: "How natural does the voice actually sound?",
        answer: "Most callers don't realise they're speaking with an AI agent unless you tell them. The voice has natural pacing, pauses, and tone, not the flat, robotic delivery people associate with older IVR systems.",
      },
      {
        question: "What happens if the AI can't handle something?",
        answer: "It hands the call over to a human on your team, with full context already passed across: what the caller said, what they need, and what's already been done. No making the customer repeat themselves.",
      },
      {
        question: "Can a human jump into a live call?",
        answer: "Yes. Anyone on your team can take over a call mid-conversation, at any point, without the customer noticing a hard handoff.",
      },
      {
        question: "Can I keep my existing phone number?",
        answer: "Yes. Callacy works with your existing UK landline or mobile number, or you can use one of the free numbers included in your plan.",
      },
      {
        question: "Is this only for large businesses?",
        answer: "No, the Pay As You Go and Starter plans are specifically built for sole traders and small teams. You only pay for what you actually use.",
      },
    ],
  },
  {
    label: "Automation",
    icon: "⚙️",
    items: [
      {
        question: "Do I need any technical knowledge to build a workflow?",
        answer: "None at all. You describe what you want in plain English, the same way you'd brief a new member of staff, and Callacy builds the automation behind the scenes.",
      },
    ],
  },
  {
    label: "Business Features",
    icon: "🏢",
    items: [
      {
        question: "Is my customer data secure and UK GDPR compliant?",
        answer: "Yes. Callacy is registered with the ICO and built to UK GDPR standards, with full audit logging on every call and workflow.",
      },
    ],
  },
  {
    label: "Pricing & Setup",
    icon: "💷",
    items: [
      {
        question: "Is VAT included in the prices shown?",
        answer: "No, prices are shown excluding VAT, in line with standard UK B2B pricing practice. VAT is added at checkout where applicable.",
      },
    ],
  },
];

export const caFAQ_CATEGORIES = [
  {
    label: "AI Front Desk",
    icon: "📞",
    items: [
      {
        question: "Is this just a phone answering service?",
        answer: "No. Callacy is a complete front desk operation. It answers calls, books appointments, captures leads, handles common questions, runs outbound follow-ups, and transfers calls to your team with full context. It covers everything a dedicated front desk team would manage.",
      },
      {
        question: "What happens when a caller needs a real person on the line?",
        answer: "Callacy recognises when a human needs to step in, prepares a brief context summary, and transfers the call to the right person on your team. Every handover is warm, informed, and seamless for the caller.",
      },
      {
        question: "Does it handle French language calls?",
        answer: "Yes. Your front desk can be configured for English, French, or both, which is particularly valuable for businesses serving customers across Quebec, New Brunswick, and bilingual communities right across the country.",
      },
    ],
  },
  {
    label: "Setup & Number",
    icon: "🚀",
    items: [
      {
        question: "How quickly can we get started?",
        answer: "Most Canadian businesses have their full front desk live within the same day. There is no technical setup on your end. A single onboarding session is all it takes to go from signup to handling calls.",
      },
      {
        question: "Can I use my existing business phone number?",
        answer: "Yes. Forward your current Canadian number to Callacy and your customers keep dialling the number they already know. Nothing about their experience changes at all.",
      },
    ],
  },
  {
    label: "Privacy & Plans",
    icon: "🔒",
    items: [
      {
        question: "What about Canadian privacy laws and PIPEDA?",
        answer: "We understand that Canadian businesses have real obligations around how customer data is handled. Get in touch with our team for a complete breakdown of how call data is stored, processed, and protected under Canadian privacy requirements.",
      },
      {
        question: "Are we locked into a contract?",
        answer: "No. Every plan runs month to month. Cancel whenever you want with no penalties and no difficult conversations.",
      },
    ],
  },
];

export const FAQ_ITEMS = FAQ_CATEGORIES.flatMap(cat => cat.items);
export const USFAQ_ITEMS = usFAQ_CATEGORIES.flatMap(cat => cat.items);
export const UKFAQ_ITEMS = ukFAQ_CATEGORIES.flatMap(cat => cat.items);
export const CAFAQ_ITEMS = caFAQ_CATEGORIES.flatMap(cat => cat.items);
