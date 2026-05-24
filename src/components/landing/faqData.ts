export const FAQ_CATEGORIES = [
  {
    label: "AI Calling",
    icon: "📞",
    items: [
      {
        question: "How does Callacy handle incoming calls?",
        answer: "Every call gets picked up on the first ring by a natural-sounding voice agent. It works out what the caller actually wants, gathers the details, books appointments, answers common questions, and only loops in a human when the conversation genuinely needs one. No hold music, no IVR maze.",
      },
      {
        question: "How natural does the voice actually sound?",
        answer: "Most callers don't realize they're talking to AI for the first minute or two, and many never do. Try the live demo above and judge for yourself — it's literally the same engine that's on the phones.",
      },
      {
        question: "What happens if the AI can't handle something?",
        answer: "It does the smart thing — it escalates. Either to a teammate by SMS or email with a full call summary, or by transferring the call live to whoever's available. Nothing gets dropped.",
      },
      {
        question: "Can a human jump into a live call?",
        answer: "Yes. Any team member can take over mid-call without the caller missing a beat. The AI hands off cleanly and stays around in case it's needed again.",
      },
      {
        question: "Can I keep my existing phone number?",
        answer: "Yes. Port your number across, or use a fresh one Callacy provides. Whatever works for your setup.",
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
        answer: "Yes. Every new account starts with free trial minutes so you can experience Callacy's full call quality before committing. No credit card required to start.",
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
        answer: "Yes. Every new account starts with free trial minutes so you can experience Callacy's full call quality before committing. No credit card required to start.",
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

export const FAQ_ITEMS = FAQ_CATEGORIES.flatMap(cat => cat.items);
export const USFAQ_ITEMS = usFAQ_CATEGORIES.flatMap(cat => cat.items);
