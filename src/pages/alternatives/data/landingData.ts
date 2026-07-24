// ---------------------------------------------------------------------------
// Data registry for the /alternative/:slug landing pages.
//
// The page component is fully generic — to add a new competitor page you only
// add an entry to ALTERNATIVES below. Nothing in the page component needs to
// change. Any slug not present here renders the "not found" state.
// ---------------------------------------------------------------------------

export interface FeatureComparisonItem {
  name: string;
  description: string;
  callacyHas: boolean;
  rubyHas: boolean;
  notes: string;
}

export interface SwitchReasonItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  iconName: string;
  highlightColor: string;
}

export interface ChoiceFeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  badge: string;
  details: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

/** Drives the competitor side of the ROI calculator. */
export interface SimulatorPricing {
  /** Initial calculator position for this competitor (defaults to 350 calls). */
  initialCallVolume?: number;
  /** Average minutes per call, used to convert call volume into billed minutes. */
  avgCallMinutes: number;
  /** Flat-cost bands, evaluated in order against total billed minutes. */
  bands: { maxMinutes: number; cost: number }[];
  /** Applied once minutes exceed the final band. */
  overage: { fromMinutes: number; baseCost: number; perMinute: number };
  /** Optional flat Callacy price for competitor pages built around flat-rate messaging. */
  callacyFlatCost?: number;
}

export interface AlternativeLandingData {
  slug: string;
  /** Display name used throughout the page, e.g. "Ruby Receptionists". */
  competitor: string;
  /** Short name for tight spaces (table headers, calculator labels). */
  competitorShort: string;

  seoTitle: string;
  seoDescription: string;

  hero: {
    badge: string;
    /** Rendered as: Best <highlight> Alternative */
    headlineHighlight: string;
    /** Short savings claim shown directly beneath the H1. Omit to hide. */
    savingsLine?: string;
    description: string;
    trustBadges: string[];
    headlineFull?: string;
    ctaText?: string;
  };

  competitorCard: {
    eyebrow: string;
    badge: string;
    price: string;
    priceSuffix: string;
    bullets: string[];
    footnote: string;
  };

  callacyCard: {
    eyebrow: string;
    ribbon: string;
    price: string;
    priceSuffix: string;
    bullets: string[];
  };

  simulator: SimulatorPricing;

  sectionCopy?: {
    switchHeading: string;
    switchDescription: string;
    featureDescription: string;
    stepsDescription: string;
  };

  comparisonFeatures: FeatureComparisonItem[];
  switchReasons: SwitchReasonItem[];
  chooseCallacyFeatures: ChoiceFeatureItem[];
  steps: StepItem[];
  faqs: FAQItem[];

  finalCta: {
    badge: string;
    heading: string;
    description: string;
    trustPoints: string[];
    ctaText?: string;
  };
}

// ---------------------------------------------------------------------------
// Shared blocks — these are Callacy-side and identical across competitors, so
// they're defined once and referenced by each entry. Override per-competitor
// simply by inlining a different array in that entry.
// ---------------------------------------------------------------------------

export const CHOOSE_CALLACY_FEATURES: ChoiceFeatureItem[] = [
  {
    id: "ai-recep",
    title: "AI Receptionist",
    description: "Trained on your business, your tone, and your services. It sounds natural, handles objections, and answers questions the way your best staff member would.",
    iconName: "Bot",
    badge: "Most Popular"
  },
  {
    id: "booking",
    title: "Appointment Booking",
    description: "Connects straight to your calendar. Callacy books, reschedules, and confirms appointments while you focus on the actual work.",
    iconName: "Calendar"
  },
  {
    id: "routing",
    title: "Smart Call Routing",
    description: "Understands what the caller needs and sends them to the right person immediately, instead of forcing them through a generic menu.",
    iconName: "GitMerge"
  },
  {
    id: "crm",
    title: "CRM Integrations",
    description: "Syncs caller details and call logs directly into HubSpot, Salesforce, or whichever CRM your team already relies on.",
    iconName: "Database"
  },
  {
    id: "summaries",
    title: "Instant Summaries",
    description: "The moment a call ends, you get a clean written recap, key details, requests, and next steps included, with no manual note-taking.",
    iconName: "FileText",
    badge: "AI Powered"
  },
  {
    id: "always-on",
    title: "Available 24/7",
    description: "No shifts, no sick days, no missed calls. Callacy answers every single call, any time of day, anywhere in the world.",
    iconName: "ShieldAlert"
  }
];

export const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Connect Your Number",
    description: "Forward your existing business line to Callacy, or claim a brand new number, whichever fits your setup better.",
    badge: "Step 1",
    details: "Keep your current number or choose a new one."
  },
  {
    number: "02",
    title: "Train Your AI Receptionist",
    description: "Upload your FAQs, services, and pricing. Callacy learns your business in minutes and starts sounding like part of your team.",
    badge: "Step 2",
    details: "No developers or code required."
  },
  {
    number: "03",
    title: "Start Answering Every Call",
    description: "Callacy takes over immediately, handling bookings, questions, and qualified leads while syncing everything back to your CRM.",
    badge: "Step 3",
    details: "Full setup usually takes less than a day."
  }
];

// ---------------------------------------------------------------------------
// Per-competitor entries. Add a new slug here to publish a new page.
// ---------------------------------------------------------------------------

export const ALTERNATIVES: Record<string, AlternativeLandingData> = {
  "ruby": {
    slug: "ruby",
    competitor: "Ruby Receptionists",
    competitorShort: "Ruby Receptionist",

    seoTitle: "Best Ruby Receptionists Alternative | Callacy AI",
    seoDescription:
      "Compare Callacy AI vs Ruby Receptionists. Get 24/7 call answering, appointment booking, and lead routing for 92% less than Ruby's per-minute pricing.",

    hero: {
      badge: "Your Complete Virtual Front Desk",
      headlineHighlight: "Ruby Receptionists",
      savingsLine: "Callacy offers the same features for 92% less.",
      description:
        "Looking for a virtual receptionist to replace or compare with Ruby Receptionists? Callacy is a complete front desk, not just a call answering service. It answers every call instantly, books appointments, handles common questions, and routes leads to the right person, at a fraction of the cost.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Extra charges apply",
      price: "$250",
      priceSuffix: "/month",
      bullets: [
        "Billed per minute, extra charges apply",
        "Covers only 30 receptionist minutes per month",
        "Rates jump sharply once you go over your limit",
        "No live rollover if a call runs long or transfers fail",
      ],
      footnote: "Ruby Receptionists — $250/month",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Every minute included, no hidden per-call fees",
        "Costs significantly less every month",
        "Calls answered instantly, day or night",
        "Direct calendar booking and automatic call summaries after every conversation",
      ],
    },

    simulator: {
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 50, cost: 530 },
        { maxMinutes: 100, cost: 1061 },
        { maxMinutes: 200, cost: 2121 },
        { maxMinutes: 500, cost: 3712 },
      ],
      overage: { fromMinutes: 500, baseCost: 3712, perMinute: 10.606 },
    },

    comparisonFeatures: [
      {
        name: "Round-the-clock coverage",
        description: "Every call answered, including nights, weekends, and holidays.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby Receptionists: No"
      },
      {
        name: "AI Receptionist",
        description: "Trained specifically on your business, not a shared script.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby Receptionists: No"
      },
      {
        name: "Zero hold time",
        description: "Calls picked up instantly, no queue, no waiting.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby Receptionists: Limited"
      },
      {
        name: "Appointment Booking",
        description: "Syncs directly with your calendar in real time.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby Receptionists: Add-on"
      },
      {
        name: "Smart Call Routing",
        description: "Sends each caller to the right department automatically.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby Receptionists: Limited"
      },
      {
        name: "Live Call Transfer",
        description: "Hands off urgent calls to a real person in seconds.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby Receptionists: Yes"
      },
      {
        name: "CRM Integration",
        description: "Connects with the tools you already use.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby Receptionists: Limited"
      },
      {
        name: "AI Lead Qualification",
        description: "Filters and scores leads before they reach your team.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby Receptionists: No"
      },
      {
        name: "Instant Call Summaries",
        description: "A written recap lands in your inbox after every call.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby Receptionists: No"
      },
      {
        name: "Multilingual Support",
        description: "Serves customers in the language they're comfortable with.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby Receptionists: No"
      }
    ],

    switchReasons: [
      {
        id: "costs",
        title: "Rising Monthly Bills",
        description: "Ruby's per-minute pricing adds up fast. One busy month can quietly double your invoice.",
        metric: "Save up to 92%",
        metricLabel: "Top reason for switching",
        iconName: "TrendingUp",
        highlightColor: "text-red-600 bg-red-50 border-red-100"
      },
      {
        id: "hours",
        title: "Restricted Coverage Hours",
        description: "Most human receptionist plans stop nights and weekends, right when urgent calls tend to happen.",
        metric: "24/7/365",
        metricLabel: "Always-on availability",
        iconName: "Clock",
        highlightColor: "text-blue-600 bg-blue-50 border-blue-100"
      },
      {
        id: "manual",
        title: "Manual, Inconsistent Handling",
        description: "Human agents get tired, put callers on hold, and forget to log details. Callacy never does.",
        metric: "0 seconds on hold",
        metricLabel: "Immediate answers",
        iconName: "Zap",
        highlightColor: "text-amber-600 bg-amber-50 border-amber-100"
      }
    ],

    chooseCallacyFeatures: CHOOSE_CALLACY_FEATURES,
    steps: STEPS,

    faqs: [
      {
        question: "What is Callacy, and how is it different from Ruby Receptionists?",
        answer: "Callacy is an AI-powered phone receptionist that answers calls instantly, books appointments, and qualifies leads around the clock. Unlike Ruby, there's no reliance on human availability, no per-minute overage fees, and no waiting on hold.",
        category: "General"
      },
      {
        question: "How does the pricing actually compare?",
        answer: "Ruby charges per minute past a set monthly limit, so costs climb quickly once call volume rises. Callacy runs on a flat monthly rate that stays predictable no matter how busy your business gets.",
        category: "Pricing"
      },
      {
        question: "Can Callacy transfer calls to my real phone?",
        answer: "Yes. Callacy can hand off any call to you or a teammate in real time whenever a conversation needs a human touch.",
        category: "Features"
      },
      {
        question: "Does it sound robotic on the phone?",
        answer: "No. Callacy is trained on natural, conversational speech patterns and your specific business details, so callers get clear, helpful answers instead of a stiff script.",
        category: "Technology"
      },
      {
        question: "How long does it take to set up?",
        answer: "Most businesses are fully live within a day. You connect your number, add your business details, and Callacy starts handling calls right away.",
        category: "Setup"
      },
      {
        question: "Is Callacy secure and compliant?",
        answer: "Yes. Callacy follows HIPAA and GDPR standards, so your customer data and call records stay protected.",
        category: "Security"
      }
    ],

    finalCta: {
      badge: "Your Complete Virtual Front Desk",
      heading: "Ready to Leave Ruby Receptionists Behind?",
      description:
        "See for yourself how Callacy answers every call, books every appointment, and never puts a customer on hold.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
    },
  },
  "smith-ai": {
    slug: "smith-ai",
    competitor: "Smith.ai",
    competitorShort: "Smith.ai",

    seoTitle: "Smith.ai Alternative: Callacy AI Virtual Receptionist",
    seoDescription: "See how Callacy AI compares to Smith.ai. One flat monthly rate, a dedicated AI receptionist, and instant call answering, no per-call fees.",

    hero: {
      badge: "Your Complete Virtual Front Desk",
      headlineHighlight: "Smarter Smith.ai",
      headlineFull: "The Smarter Smith.ai Alternative",
      ctaText: "Start Your Free Trial",
      savingsLine: "Callacy offers the same coverage for a fraction of the price.",
      description: "Comparing virtual receptionist services and wondering if there's something better than Smith.ai? Callacy is a complete front-desk solution, not just a call-answering service. It picks up every call instantly, books appointments, answers common questions, and routes leads to the right person, without the per-call fees.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Per-call fees",
      price: "$292",
      priceSuffix: "/month",
      bullets: [
        "Priced per call, with overage fees once you pass your plan",
        "Human agents shared across multiple client accounts",
        "Costs rise fast during busy seasons or marketing pushes",
        "Setup and onboarding can take a week or more",
      ],
      footnote: "Smith.ai — $292/month",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Flat monthly rate, no per-call charges",
        "Dedicated AI receptionist trained only on your business",
        "Answers instantly, with zero wait time for callers",
        "Live in under a day, with calendar syncing and call summaries included",
      ],
    },

    simulator: {
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 50, cost: 420 },
        { maxMinutes: 100, cost: 840 },
        { maxMinutes: 200, cost: 1680 },
        { maxMinutes: 500, cost: 2940 },
      ],
      overage: { fromMinutes: 500, baseCost: 2940, perMinute: 8.4 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving On From Smith.ai",
      switchDescription: "Outsourced call services share the same recurring frustrations. Here's how Callacy removes them.",
      featureDescription: "We didn't cut corners to undercut Smith.ai on price. Callacy still handles complex routing, maintains full call history, and integrates with the tools you already use to run your business.",
      stepsDescription: "No lengthy onboarding, no waiting on a training period. Most businesses have Callacy answering calls the same day they sign up.",
    },

    comparisonFeatures: [
      { name: "Flat monthly pricing", description: "No surprise charges when call volume spikes", callacyHas: true, rubyHas: false, notes: "Smith.ai: No" },
      { name: "Dedicated AI receptionist", description: "Trained only on your business, not shared across clients", callacyHas: true, rubyHas: false, notes: "Smith.ai: No" },
      { name: "Zero hold time", description: "Every caller answered instantly, no queue", callacyHas: true, rubyHas: false, notes: "Smith.ai: Limited" },
      { name: "Appointment booking", description: "Books directly into your calendar in real time", callacyHas: true, rubyHas: true, notes: "Smith.ai: Yes" },
      { name: "Smart call routing", description: "Sends callers to the right department automatically", callacyHas: true, rubyHas: true, notes: "Smith.ai: Limited" },
      { name: "Live call transfer", description: "Escalates urgent calls to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Smith.ai: Yes" },
      { name: "CRM integration", description: "Works with the tools your team already uses", callacyHas: true, rubyHas: true, notes: "Smith.ai: Limited" },
      { name: "AI lead qualification", description: "Scores and filters leads before they reach your team", callacyHas: true, rubyHas: true, notes: "Smith.ai: Limited" },
      { name: "Instant call summaries", description: "A written recap after every single call", callacyHas: true, rubyHas: false, notes: "Smith.ai: Add-on" },
      { name: "Multilingual support", description: "Talks to customers in the language they prefer", callacyHas: true, rubyHas: true, notes: "Smith.ai: Limited" },
    ],

    switchReasons: [
      { id: "costs", title: "Unpredictable Monthly Costs", description: "Per-call pricing means your bill swings with every marketing campaign or seasonal rush. Budgeting becomes a guessing game.", metric: "Flat rate", metricLabel: "Every month", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "hours", title: "Shared, Rotating Agents", description: "Your callers rarely speak to the same person twice, so answers can be inconsistent and details get lost between shifts.", metric: "One dedicated AI", metricLabel: "Receptionist", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "manual", title: "Slow Onboarding", description: "Getting a human team trained on your business can take days or weeks before calls sound right.", metric: "Under a day", metricLabel: "To go live", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained on your business, your services, and your tone. It answers naturally and consistently, call after call, without rotating between different agents.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Syncs directly with your calendar. Callacy books, reschedules, and confirms appointments without you lifting a finger.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Understands the reason for the call and sends it to the right person immediately, instead of relying on a generic script.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Logs caller details and call history straight into HubSpot, Salesforce, or whichever CRM your team already uses.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "As soon as a call ends, a clean written recap lands in your inbox, including key points, requests, and next steps.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "No shift schedules, no rotating agents, no missed calls. Callacy answers every call, any time, anywhere.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Connect Your Number", description: "Forward your existing business line to Callacy, or claim a new number, whichever suits your setup.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Train Your AI Receptionist", description: "Upload your FAQs, services, and pricing. Callacy learns your business in minutes and starts sounding like part of your team.", badge: "Step 2", details: "No lengthy training period." },
      { number: "03", title: "Start Answering Every Call", description: "Callacy takes over right away, handling bookings, questions, and qualified leads, while syncing everything back to your CRM.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "What is Callacy, and how is it different from Smith.ai?", answer: "Callacy is an AI-powered virtual receptionist that answers every call instantly, books appointments, and qualifies leads around the clock. Unlike Smith.ai, there's a dedicated AI trained only on your business, a flat monthly rate, and no per-call billing.", category: "General" },
      { question: "How does the pricing actually compare?", answer: "Smith.ai charges per call, so costs climb whenever your call volume rises. Callacy runs on one flat monthly rate that stays the same no matter how busy your business gets.", category: "Pricing" },
      { question: "Can Callacy transfer calls to my real phone?", answer: "Yes. Callacy can hand off any call to you or a teammate in real time whenever a conversation needs a human touch.", category: "Features" },
      { question: "Will callers notice they're talking to an AI?", answer: "Callacy is trained on natural, conversational speech and your specific business details, so callers get clear, helpful answers instead of a generic script read by a rotating agent.", category: "Technology" },
      { question: "How long does setup take?", answer: "Most businesses are fully live within a day. You connect your number, add your business details, and Callacy starts handling calls right away.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy complies with HIPAA and GDPR standards, so your customer data and call records remain protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Your Complete Virtual Front Desk",
      heading: "Ready to Leave Smith.ai Behind?",
      description: "See for yourself how Callacy answers every call, books every appointment, and never puts a customer on hold.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "nexa": {
    slug: "nexa",
    competitor: "Nexa",
    competitorShort: "Nexa",

    seoTitle: "The Best Nexa Alternative | Callacy AI",
    seoDescription: "Compare Callacy AI to Nexa. Get a dedicated AI receptionist and one flat monthly rate, without Nexa's bundled minute packages.",

    hero: {
      badge: "Your Complete Virtual Front Desk",
      headlineHighlight: "Nexa",
      headlineFull: "The Simpler Nexa Alternative for Small Businesses",
      savingsLine: "Callacy gives you the same coverage without the minute-package math.",
      description: "Callacy is a complete front desk for small businesses looking for a Nexa alternative, not just a shared call center pool. It answers instantly, books appointments, resolves common questions, and routes leads, all on one flat monthly plan.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Try It Free",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Bundled minute packages",
      price: "$270",
      priceSuffix: "/month",
      bullets: [
        "Sold as bundled minute packages, with fees once you go over",
        "Calls picked up by whichever agent is free in the shared pool",
        "Bilingual support and CRM sync usually cost extra",
        "Onboarding can take several business days",
      ],
      footnote: "Nexa — $270/month",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "One flat monthly rate, unlimited calls included",
        "The same dedicated AI receptionist answers every time",
        "Multilingual support and CRM sync included, no extra fees",
        "Live and answering calls within a day",
      ],
    },

    simulator: {
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 50, cost: 270 },
        { maxMinutes: 100, cost: 540 },
        { maxMinutes: 200, cost: 1350 },
        { maxMinutes: 350, cost: 2650 },
      ],
      overage: { fromMinutes: 350, baseCost: 2650, perMinute: 7.57 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving On From Nexa",
      switchDescription: "Bundled call center plans come with the same recurring frustrations. Here's how Callacy removes them.",
      featureDescription: "We didn't cut features to beat Nexa on price. Callacy still handles complex routing, keeps full call history, and connects with the tools your team already uses.",
      stepsDescription: "No bundled plans to configure, no minute limits to track. Most businesses have Callacy answering calls the same day they sign up.",
    },

    comparisonFeatures: [
      { name: "Flat monthly pricing", description: "No minute packages or overage tracking", callacyHas: true, rubyHas: false, notes: "Nexa: No" },
      { name: "Dedicated AI receptionist", description: "The same trained assistant on every call", callacyHas: true, rubyHas: false, notes: "Nexa: No" },
      { name: "Zero hold time", description: "Calls answered instantly, no queue", callacyHas: true, rubyHas: false, notes: "Nexa: Limited" },
      { name: "Appointment booking", description: "Books directly into your calendar in real time", callacyHas: true, rubyHas: true, notes: "Nexa: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "Nexa: Limited" },
      { name: "Live call transfer", description: "Escalates urgent calls to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Nexa: Yes" },
      { name: "CRM integration", description: "Included by default, no setup fees", callacyHas: true, rubyHas: false, notes: "Nexa: Add-on" },
      { name: "AI lead qualification", description: "Scores leads before they reach your team", callacyHas: true, rubyHas: false, notes: "Nexa: No" },
      { name: "Instant call summaries", description: "A written recap after every call, included", callacyHas: true, rubyHas: false, notes: "Nexa: Add-on" },
      { name: "Multilingual support", description: "Included, not billed separately", callacyHas: true, rubyHas: false, notes: "Nexa: Add-on" },
    ],

    switchReasons: [
      { id: "minutes", title: "Confusing Minute Packages", description: "Keeping track of how many minutes are left, and getting hit with overage charges, turns a simple service into a monthly puzzle.", metric: "One flat rate", metricLabel: "Always", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "quality", title: "Inconsistent Call Quality", description: "Different agents pick up different calls, so what your customers hear depends entirely on who's on shift.", metric: "Same AI", metricLabel: "Every call", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "addons", title: "Paid Add-Ons Everywhere", description: "Bilingual support, CRM syncing, and call summaries often show up as extra charges on top of the base plan.", metric: "Everything", metricLabel: "Included", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained specifically on your business, so every caller gets the same accurate, consistent answers, not whoever happens to be on shift.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Connects directly to your calendar. Callacy books, reschedules, and confirms appointments without any manual back and forth.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Understands why someone is calling and sends it to the right place immediately, instead of a generic hold menu.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Logs caller details and call history straight into HubSpot, Salesforce, or whichever CRM your team already runs on, included from day one.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "The moment a call ends, a clean written recap lands in your inbox, key details and next steps included.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "No shift changes, no call center queue. Callacy answers every call, any time of day.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Connect Your Number", description: "Forward your existing business line to Callacy, or claim a new number, whichever suits your setup.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Train Your AI Receptionist", description: "Upload your FAQs, services, and pricing. Callacy learns your business in minutes and starts sounding like part of your team.", badge: "Step 2", details: "No developers or code required." },
      { number: "03", title: "Start Answering Every Call", description: "Callacy takes over right away, handling bookings, questions, and qualified leads, while syncing everything back to your CRM.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "What is Callacy, and how is it different from Nexa?", answer: "Callacy is an AI-powered virtual receptionist that answers every call instantly, books appointments, and qualifies leads around the clock. Unlike Nexa, there are no minute packages, no shared agent pool, and no paid add-ons for basic features.", category: "General" },
      { question: "How does the pricing actually compare?", answer: "Nexa sells its service in bundled minute packages, so costs rise once you go past your allotment. Callacy runs on one flat monthly rate that covers unlimited call handling.", category: "Pricing" },
      { question: "Can Callacy transfer calls to my real phone?", answer: "Yes. Callacy can hand off any call to you or a teammate in real time whenever a conversation needs a human touch.", category: "Features" },
      { question: "Will every call sound the same?", answer: "Yes. Since one dedicated AI handles every call, your customers get consistent answers every time, unlike a shared agent pool where quality can shift.", category: "Technology" },
      { question: "How long does setup take?", answer: "Most businesses are fully live within a day. You connect your number, add your business details, and Callacy starts handling calls right away.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy follows HIPAA and GDPR standards, so your customer data and call records stay protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Your Complete Virtual Front Desk",
      heading: "Ready to Leave Nexa Behind?",
      description: "See for yourself how Callacy answers every call, books every appointment, and never charges you for going over a minute limit.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "answerconnect": {
    slug: "answerconnect",
    competitor: "AnswerConnect",
    competitorShort: "AnswerConnect",

    seoTitle: "Best AnswerConnect Alternative for 2026 | Callacy AI",
    seoDescription: "Stop paying by the minute. Callacy AI offers unlimited call handling, appointment booking, and CRM sync for one flat monthly price.",

    hero: {
      badge: "Your Complete Virtual Front Desk",
      headlineHighlight: "AnswerConnect",
      headlineFull: "A Smarter Way to Replace AnswerConnect",
      description: "Comparing AnswerConnect against other virtual receptionist options? Callacy handles your entire front desk, not just an outsourced call queue. It answers instantly, books appointments, clears up routine questions, and sends leads to the right person, all for one flat monthly price.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Try It Free",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Per-minute billing",
      price: "$310",
      priceSuffix: "/month",
      bullets: [
        "Priced per minute, with charges rising once you pass your plan",
        "Calls handled by a rotating team of outsourced agents",
        "Custom scripting and integrations often cost extra",
        "Onboarding can stretch out over several days",
      ],
      footnote: "AnswerConnect — $310/month",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "One flat monthly rate, no per-minute billing",
        "A single dedicated AI receptionist trained on your business",
        "Custom scripting, CRM sync, and call summaries included",
        "Live and answering calls within a day",
      ],
    },

    simulator: {
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 50, cost: 310 },
        { maxMinutes: 100, cost: 775 },
        { maxMinutes: 200, cost: 1550 },
        { maxMinutes: 350, cost: 3100 },
      ],
      overage: { fromMinutes: 350, baseCost: 3100, perMinute: 8.86 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving On From AnswerConnect",
      switchDescription: "Outsourced answering services share the same recurring frustrations. Here's how Callacy removes them.",
      featureDescription: "We didn't cut features to beat AnswerConnect on price. Callacy still handles complex routing, keeps a complete call history, and works alongside the tools you already run your business on.",
      stepsDescription: "No lengthy scripting sessions, no waiting through a training period. Most businesses have Callacy live and taking calls the same day they sign up.",
    },

    comparisonFeatures: [
      { name: "Flat monthly pricing", description: "No per-minute billing or overage charges", callacyHas: true, rubyHas: false, notes: "AnswerConnect: No" },
      { name: "Dedicated AI receptionist", description: "The same trained assistant on every call", callacyHas: true, rubyHas: false, notes: "AnswerConnect: No" },
      { name: "Zero hold time", description: "Calls answered instantly, no queue", callacyHas: true, rubyHas: false, notes: "AnswerConnect: Limited" },
      { name: "Appointment booking", description: "Books directly into your calendar in real time", callacyHas: true, rubyHas: true, notes: "AnswerConnect: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "AnswerConnect: Limited" },
      { name: "Live call transfer", description: "Escalates urgent calls to a real person in seconds", callacyHas: true, rubyHas: true, notes: "AnswerConnect: Yes" },
      { name: "CRM integration", description: "Included by default, no setup fees", callacyHas: true, rubyHas: false, notes: "AnswerConnect: Add-on" },
      { name: "AI lead qualification", description: "Scores leads before they reach your team", callacyHas: true, rubyHas: false, notes: "AnswerConnect: No" },
      { name: "Instant call summaries", description: "A written recap after every call, included", callacyHas: true, rubyHas: false, notes: "AnswerConnect: Add-on" },
      { name: "Multilingual support", description: "Included, not billed separately", callacyHas: true, rubyHas: false, notes: "AnswerConnect: Add-on" },
    ],

    switchReasons: [
      { id: "minute-bills", title: "Unpredictable Per-Minute Bills", description: "Every extra minute on the phone adds to your invoice, so a busy month can quietly cost far more than expected.", metric: "One flat rate", metricLabel: "Always", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "rotating-agents", title: "Rotating Outsourced Agents", description: "Calls get picked up by whoever is available on the team, so your customers rarely speak to the same voice twice.", metric: "Same AI", metricLabel: "Every call", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "customization", title: "Extra Fees for Customization", description: "Custom scripts, integrations, and detailed reporting often come as paid add-ons on top of the base plan.", metric: "Everything", metricLabel: "Included", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Built around your business, your services, and how you talk to customers, so every caller hears the same clear, accurate answers instead of a rotating cast of agents.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Reads and writes directly to your calendar. Callacy books, moves, and confirms appointments on its own, no back-and-forth emails needed.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Figures out what the caller actually wants and sends the call to the right place on the first try, skipping the usual menu of options.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Pushes caller information and call history into HubSpot, Salesforce, or whatever CRM your team is already using, set up from the very first day.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap shows up in your inbox right after each call wraps up, covering what was said, what was requested, and what happens next.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Runs around the clock with no shifts to schedule and no outsourced queue to wait in. Callacy picks up at any hour, every day of the year.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Forward Your Number", description: "Point your existing business line to Callacy, or pick up a brand new number if you'd rather start fresh.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Set Up Your AI Receptionist", description: "Share your FAQs, services, and pricing details. Callacy picks up your business quickly and starts answering the way your team would.", badge: "Step 2", details: "No lengthy training period." },
      { number: "03", title: "Go Live", description: "Callacy takes every incoming call from that point on, handling bookings and questions while pushing every detail into your CRM automatically.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "Why do businesses move away from AnswerConnect?", answer: "Most switch because per-minute billing makes costs hard to predict, and calls get spread across a rotating team instead of one consistent voice. Callacy solves both with a flat rate and a single trained AI.", category: "General" },
      { question: "What happens to calls that need a real person?", answer: "Callacy escalates them immediately. The moment a caller needs more than a quick answer, the call gets passed to you or your team without any delay.", category: "Features" },
      { question: "Do I lose the custom scripts and greetings I already use?", answer: "No. Whatever tone, greeting, or scripted responses your business relies on can be rebuilt inside Callacy during setup, so nothing about your brand voice gets lost in the switch.", category: "Setup" },
      { question: "Does Callacy work with the CRM I already have set up?", answer: "Yes. Callacy connects with common CRMs like HubSpot and Salesforce out of the box, so caller information flows in automatically without extra configuration.", category: "Integrations" },
      { question: "What does switching from AnswerConnect actually involve?", answer: "You forward your existing number, share your business details and pricing, and Callacy is ready to take calls, usually within a day, with no long transition period.", category: "Setup" },
      { question: "Is my customer data handled safely?", answer: "Yes. Callacy meets HIPAA and GDPR requirements, so sensitive caller information and records are protected throughout.", category: "Security" },
    ],

    finalCta: {
      badge: "Your Complete Virtual Front Desk",
      heading: "Ready to Leave AnswerConnect Behind?",
      description: "See for yourself how Callacy answers every call, books every appointment, and never charges you by the minute.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "dialzara": {
    slug: "dialzara",
    competitor: "Dialzara",
    competitorShort: "Dialzara",

    seoTitle: "Comparing Complete AI Front Desk | Callacy AI",
    seoDescription: "Get the full picture on Callacy AI vs Dialzara, from call limits and CRM depth to pricing and setup time.",

    hero: {
      badge: "Your Complete Virtual Front Desk",
      headlineHighlight: "Dialzara",
      headlineFull: "A More Complete Alternative to Dialzara",
      savingsLine: "Skip Dialzara and Save $720 a Year",
      description: "Dialzara works fine for the basics, but tiered call limits and shallow integrations start to show once your business grows. Callacy gives you unlimited calls, deep CRM syncing, and a receptionist trained specifically on how your business runs, not a generic template.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Capped plan",
      price: "$49",
      priceSuffix: "/month",
      bullets: [
        "Call minutes capped, with a forced upgrade once you hit the ceiling",
        "Limited to basic CRM connections",
        "Customization options are fairly shallow out of the box",
        "Higher tiers needed to unlock reporting and multi-location support",
      ],
      footnote: "Dialzara — $49/month (capped plan)",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Unlimited calls, no tier upgrades needed as you grow",
        "Deep CRM syncing with the tools you already use",
        "Fully customizable to your scripts, tone, and workflows",
        "Multi-location and detailed reporting included by default",
      ],
    },

    simulator: {
      initialCallVolume: 600,
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 100, cost: 49 },
        { maxMinutes: 300, cost: 99 },
        { maxMinutes: 600, cost: 149 },
      ],
      overage: { fromMinutes: 600, baseCost: 149, perMinute: 0.25 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Growing Teams Move Past Dialzara",
      switchDescription: "Entry-level AI receptionists work well early on, but a few limits tend to surface as call volume and complexity increase.",
      featureDescription: "Callacy is built to handle complexity as your business grows, not just the basics you'd expect from an entry-level plan.",
      stepsDescription: "Moving from Dialzara doesn't mean starting over. Most businesses are fully set up with Callacy within a day.",
    },

    comparisonFeatures: [
      { name: "Unlimited calls", description: "No tier upgrades required as volume grows", callacyHas: true, rubyHas: false, notes: "Dialzara: Capped by plan" },
      { name: "Custom-trained receptionist", description: "Learns your specific services, pricing, and tone", callacyHas: true, rubyHas: false, notes: "Dialzara: Limited" },
      { name: "Zero hold time", description: "Every call answered instantly", callacyHas: true, rubyHas: true, notes: "Dialzara: Yes" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "Dialzara: Yes" },
      { name: "Deep CRM integration", description: "Two-way sync with major CRMs", callacyHas: true, rubyHas: false, notes: "Dialzara: Basic only" },
      { name: "Multi-location support", description: "Handles separate scripts per location", callacyHas: true, rubyHas: false, notes: "Dialzara: Add-on" },
      { name: "Advanced call routing", description: "Routes based on intent, not just keywords", callacyHas: true, rubyHas: false, notes: "Dialzara: Limited" },
      { name: "Detailed reporting", description: "Call analytics included from the start", callacyHas: true, rubyHas: false, notes: "Dialzara: Higher tier only" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: true, notes: "Dialzara: Yes" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Dialzara: Limited" },
    ],

    switchReasons: [
      { id: "call-cap", title: "Hitting the Call Cap", description: "Once monthly minutes run out, you're forced into a pricier tier just to keep the lights on. Callacy has no cap to hit in the first place.", metric: "Truly unlimited", metricLabel: "Calls", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "integrations", title: "Shallow Integrations", description: "Basic CRM connections cover the surface but miss deeper syncing needs like custom fields or two-way updates. Callacy goes further out of the box.", metric: "Full CRM sync", metricLabel: "Included", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "generic", title: "Generic Script Feel", description: "Entry-level bots can sound templated once conversations get specific. Callacy is trained directly on your business, not a shared script.", metric: "Purpose-built", metricLabel: "For your business", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Learns your services, pricing, and tone in detail, so conversations stay accurate and specific instead of falling back on generic responses.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments directly through your calendar, with no manual double-checking required.", iconName: "Calendar" },
      { id: "routing", title: "Advanced Call Routing", description: "Reads the intent behind a call and routes it correctly, even when the request doesn't match an obvious keyword.", iconName: "GitMerge" },
      { id: "crm", title: "Deep CRM Integrations", description: "Two-way sync with HubSpot, Salesforce, and other major CRMs, including custom fields, not just a basic contact log.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries and Reporting", description: "Every call generates a written recap, and full call analytics are available from day one, no upgrade required.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Handles unlimited call volume around the clock, with no risk of hitting a plan ceiling during a busy stretch.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Port Your Number Over", description: "Bring your existing business line across, or set up a new number if you'd rather start clean.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Give Callacy the Details", description: "Share your services, pricing, and any scripts you want kept. Callacy uses these to sound like an accurate extension of your business right away.", badge: "Step 2", details: "No developers or code required." },
      { number: "03", title: "Switch Callacy On", description: "From here, Callacy takes every call, handles bookings and questions, and keeps your CRM updated in real time.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "Why would I switch from Dialzara if it's already AI-powered?", answer: "Dialzara covers the basics well, but call caps, shallow CRM connections, and limited customization become noticeable as your business scales. Callacy is built for that next stage, with unlimited calls and deeper integrations.", category: "General" },
      { question: "What happens once I go over Dialzara's call limit?", answer: "Dialzara requires an upgrade to a higher tier once you hit your monthly cap. Callacy has no such cap, so call volume never forces a plan change.", category: "Pricing" },
      { question: "Can Callacy match the scripts or tone I already use?", answer: "Yes. During setup, you can share your existing scripts, FAQs, and preferred tone, and Callacy builds its responses around them.", category: "Setup" },
      { question: "Does Callacy support more than one business location?", answer: "Yes. Callacy can run separate scripts and settings per location without needing a separate add-on plan.", category: "Features" },
      { question: "How long does switching over take?", answer: "Most businesses are fully live within a day, including number porting and initial setup.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy meets HIPAA and GDPR standards, keeping customer data and call records protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Your Complete Virtual Front Desk",
      heading: "Ready for an AI Receptionist That Scales With You?",
      description: "See how Callacy handles the complexity Dialzara's entry-level plans weren't built for.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "avoca": {
    slug: "avoca",
    competitor: "Avoca",
    competitorShort: "Avoca",
    seoTitle: "The Better Avoca Alternative for Busy Teams | Callacy AI",
    seoDescription: "Callacy AI handles real conversations, not just scripts. Get rescheduling, CRM sync, and routing built in, without the extra fees.",
    hero: {
      badge: "Your Complete Virtual Front Desk",
      headlineHighlight: "Avoca",
      headlineFull: "A More Flexible Alternative to Avoca",
      savingsLine: "Callacy Saves You $720 a Year",
      description: "Comparing Avoca with other AI voice agents? Avoca sticks to scripted flows, so real questions and last-minute changes can slow things down. Callacy adapts in real time, syncs with your calendar and CRM, and keeps every call moving.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Fixed conversation flows",
      price: "$99",
      priceSuffix: "/month",
      bullets: [
        "Built around fixed conversation flows and preset scripts",
        "Rescheduling and cancellations often require manual follow-up",
        "CRM syncing limited to a handful of supported platforms",
        "Higher usage tiers needed for advanced routing options",
      ],
      footnote: "Avoca — $99/month",
    },
    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Handles real-time conversation changes, not just fixed scripts",
        "Rescheduling and cancellations processed instantly, no follow-up needed",
        "Syncs with a wide range of CRMs out of the box",
        "Advanced routing included at every plan level",
      ],
    },
    simulator: {
      initialCallVolume: 500,
      avgCallMinutes: 1,
      bands: [{ maxMinutes: 100, cost: 99 }, { maxMinutes: 300, cost: 119 }, { maxMinutes: 500, cost: 149 }],
      overage: { fromMinutes: 500, baseCost: 149, perMinute: 0.3 },
      callacyFlatCost: 89,
    },
    sectionCopy: {
      switchHeading: "Why Teams Are Moving Past Avoca",
      switchDescription: "AI voice agents built around fixed scripts tend to struggle once a conversation goes off-plan. Here's where Callacy handles it differently.",
      featureDescription: "Callacy is built to keep up with real, unpredictable conversations, not just the ones that follow a script perfectly.",
      stepsDescription: "Moving off Avoca doesn't require rebuilding your call flows from scratch. Most businesses are live with Callacy within a day.",
    },
    comparisonFeatures: [
      { name: "Real-time conversation handling", description: "Adapts mid-call instead of following a fixed script", callacyHas: true, rubyHas: false, notes: "Avoca: Limited" },
      { name: "Instant rescheduling", description: "Changes and cancellations processed without follow-up", callacyHas: true, rubyHas: false, notes: "Avoca: Manual in some cases" },
      { name: "Wide CRM compatibility", description: "Works with most major CRMs by default", callacyHas: true, rubyHas: false, notes: "Avoca: Limited" },
      { name: "Advanced call routing", description: "Included at every plan level", callacyHas: true, rubyHas: false, notes: "Avoca: Add-on" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "Avoca: Yes" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Avoca: Yes" },
      { name: "AI lead qualification", description: "Scores leads before they reach your team", callacyHas: true, rubyHas: false, notes: "Avoca: Limited" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: true, notes: "Avoca: Yes" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Avoca: Add-on" },
      { name: "Setup time", description: "Typically live within a day", callacyHas: true, rubyHas: false, notes: "Avoca: Several days" },
    ],
    switchReasons: [
      { id: "off-script", title: "Conversations That Go Off-Script", description: "When a caller changes their mind mid-sentence, fixed-flow systems can stumble. Callacy follows the conversation wherever it goes.", metric: "Real-time", metricLabel: "Flexibility", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "rescheduling", title: "Manual Rescheduling", description: "Some changes and cancellations still need a human follow-up to close out. Callacy handles them instantly, no extra steps.", metric: "Zero manual", metricLabel: "Follow-up", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "routing", title: "Routing Locked Behind Add-Ons", description: "Smarter call routing often means paying for a higher tier. Callacy includes it in every plan from the start.", metric: "Advanced routing", metricLabel: "Included", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],
    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Follows the conversation naturally, adjusting on the fly when a caller changes topics, reschedules, or asks something unexpected.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and cancels appointments directly through your calendar, with changes reflected instantly and no manual cleanup.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Understands intent as it shifts during a call and adjusts routing accordingly, included at every plan tier.", iconName: "GitMerge" },
      { id: "crm", title: "Wide CRM Integrations", description: "Connects with a broad range of CRMs by default, so caller data flows in without needing a workaround.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap lands in your inbox the moment a call ends, covering everything discussed, script or no script.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Handles calls at any hour, adapting to each conversation the same way whether it's 2pm or 2am.", iconName: "ShieldAlert" },
    ],
    steps: [
      { number: "01", title: "Bring Your Number Across", description: "Forward your existing business line to Callacy, or set up a new number if you'd rather start clean.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Share How Your Business Actually Works", description: "Give Callacy your services, pricing, and common scenarios, including the ones that don't follow a strict script.", badge: "Step 2", details: "No developers or code required." },
      { number: "03", title: "Let Callacy Take Every Call", description: "From here, Callacy handles bookings, changes, and questions in real time, keeping your CRM updated as it goes.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],
    faqs: [
      { question: "How is Callacy different from Avoca if both use AI?", answer: "Avoca works well within fixed conversation scripts, but Callacy is built to follow a conversation as it changes, handling rescheduling, topic shifts, and unexpected questions without needing a human to step in.", category: "General" },
      { question: "What happens if a caller changes their mind mid-call?", answer: "Callacy adjusts in real time, whether that means rebooking, cancelling, or answering something unrelated to the original reason for the call.", category: "Features" },
      { question: "Does Callacy need an add-on for advanced routing like Avoca does?", answer: "No. Advanced call routing is included in every Callacy plan, with no separate tier required.", category: "Pricing" },
      { question: "Will Callacy work with my current CRM?", answer: "In most cases, yes. Callacy connects with a wide range of CRMs by default, so you're unlikely to need a custom workaround.", category: "Integrations" },
      { question: "How long does switching from Avoca take?", answer: "Most businesses are fully live within a day, including number setup and sharing your business details.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy operates under HIPAA and GDPR guidelines, keeping customer data and call records secure at every step.", category: "Security" },
    ],
    finalCta: {
      badge: "Your Complete Virtual Front Desk",
      heading: "Ready to Move Past Avoca?",
      description: "Give Callacy a real conversation to handle, changes, questions, and all, and see the difference for yourself.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "answerforce": {
    slug: "answerforce",
    competitor: "AnswerForce",
    competitorShort: "AnswerForce",
    seoTitle: "AnswerForce Alternative | Callacy AI",
    seoDescription: "See how Callacy AI stacks up against AnswerForce on pricing, consistency, setup time, and included features.",
    hero: {
      badge: "AI That Never Has an Off Day",
      headlineHighlight: "AnswerForce",
      headlineFull: "A More Reliable Alternative to AnswerForce",
      savingsLine: "Save $33,700 a Year with Callacy",
      description: "Call handling with AnswerForce can slip once volume picks up during busy hours. Callacy stays just as sharp whether it's a slow afternoon or your busiest day of the month, since one dedicated AI receptionist handles every single call.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Try It Free",
    },
    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Contract-based pricing",
      price: "$329",
      priceSuffix: "/month",
      bullets: [
        "Often requires a minimum contract term to lock in pricing",
        "Performance can slip during high call volume periods",
        "Custom call handling instructions cost extra to set up",
        "Cancelling mid-contract can carry early termination fees",
      ],
      footnote: "AnswerForce — $329/month",
    },
    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Month-to-month, cancel whenever you need to",
        "Handles peak call volume the same way it handles a quiet day",
        "Custom call handling instructions included in setup",
        "No termination fees, no lock-in period",
      ],
    },
    simulator: {
      initialCallVolume: 400,
      avgCallMinutes: 1,
      bands: [{ maxMinutes: 50, cost: 329 }, { maxMinutes: 100, cost: 725 }, { maxMinutes: 200, cost: 1450 }, { maxMinutes: 400, cost: 2900 }],
      overage: { fromMinutes: 400, baseCost: 2900, perMinute: 7.25 },
      callacyFlatCost: 89,
    },
    sectionCopy: {
      switchHeading: "Why Teams Are Moving On From AnswerForce",
      switchDescription: "Contract-based answering services come with a familiar set of trade-offs. Here's how Callacy removes them.",
      featureDescription: "We didn't lock features behind a contract to compete with AnswerForce on price. Callacy still handles complex routing, keeps full call history, and connects with the tools your team already uses.",
      stepsDescription: "No contract to sign, no waiting period. Callacy is typically answering calls the same day you sign up.",
    },
    comparisonFeatures: [
      { name: "Month-to-month billing", description: "No minimum contract term required", callacyHas: true, rubyHas: false, notes: "AnswerForce: No" },
      { name: "Consistent peak-hour performance", description: "Same call quality no matter the volume", callacyHas: true, rubyHas: false, notes: "AnswerForce: Limited" },
      { name: "Dedicated AI receptionist", description: "One trained assistant on every call", callacyHas: true, rubyHas: false, notes: "AnswerForce: No" },
      { name: "Custom call instructions", description: "Included in setup, no extra fee", callacyHas: true, rubyHas: false, notes: "AnswerForce: Add-on" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "AnswerForce: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "AnswerForce: Limited" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "AnswerForce: Yes" },
      { name: "CRM integration", description: "Works with major CRMs by default", callacyHas: true, rubyHas: false, notes: "AnswerForce: Limited" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: false, notes: "AnswerForce: Add-on" },
      { name: "Cancellation terms", description: "Cancel anytime, no penalty", callacyHas: true, rubyHas: false, notes: "AnswerForce: Often penalized" },
    ],
    switchReasons: [
      { id: "contracts", title: "Locked-In Contract Terms", description: "Committing to a set term just to get reasonable pricing makes it hard to scale down or switch providers later. Callacy stays month-to-month.", metric: "No contract", metricLabel: "Required", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "peak-hours", title: "Performance Dips at Peak Hours", description: "When call volume spikes, live agent services can struggle to keep pace. Callacy handles a rush the same way it handles a slow day.", metric: "Consistent", metricLabel: "Any time", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "setup-fees", title: "Paid Setup for Custom Instructions", description: "Getting specific call handling instructions configured often costs extra with AnswerForce. Callacy includes this from the start.", metric: "Custom setup", metricLabel: "Included", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],
    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained on your specific business details, so it performs identically whether it's answering call number one or call number two hundred that day.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments straight from your calendar, with no manual coordination needed.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Reads the purpose of the call and routes it to the right place immediately, holding up even when volume spikes.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Logs caller details and call history directly into HubSpot, Salesforce, or whichever CRM your team already runs on.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap arrives in your inbox the moment a call ends, no matter how many other calls came in that hour.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Answers every call at any hour, with the same reliability during a slow Tuesday as during your busiest seasonal rush.", iconName: "ShieldAlert" },
    ],
    steps: [
      { number: "01", title: "Connect Your Number", description: "Forward your existing business line to Callacy, or claim a new number if you'd rather start fresh.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Set Up Your Call Instructions", description: "Share your FAQs, services, pricing, and any specific handling instructions. Callacy applies them from the very first call.", badge: "Step 2", details: "Custom instructions are included." },
      { number: "03", title: "Go Live", description: "Callacy starts answering immediately, handling bookings and questions while keeping your CRM updated in real time.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],
    faqs: [
      { question: "Do I have to sign a contract to use Callacy?", answer: "No. Callacy runs month-to-month, so there's no minimum term and no penalty for cancelling whenever you need to.", category: "Pricing" },
      { question: "Does Callacy slow down during busy periods, like AnswerForce sometimes does?", answer: "No. Callacy handles a surge in calls the same way it handles a quiet stretch, since it isn't limited by how many live agents are available.", category: "Features" },
      { question: "Are custom call handling instructions included?", answer: "Yes. You can share specific instructions during setup, and there's no separate fee to configure them, unlike some AnswerForce plans.", category: "Setup" },
      { question: "Can Callacy transfer calls to my real phone?", answer: "Yes, right away. Whenever a caller needs to talk to a real person, Callacy connects them to you or your team on the spot.", category: "Features" },
      { question: "How long does setup take?", answer: "Most businesses are live within a day. Once your number is connected and your details are loaded in, calls start flowing through Callacy right away.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy is built around HIPAA and GDPR requirements, so customer data and call records are protected throughout.", category: "Security" },
    ],
    finalCta: {
      badge: "AI That Never Has an Off Day",
      heading: "Ready to Drop the Contract?",
      description: "See how Callacy keeps answering calls reliably, with no lock-in and no penalty for changing your mind.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "goodcall": {
    slug: "goodcall",
    competitor: "Goodcall",
    competitorShort: "Goodcall",
    seoTitle: "Goodcall Alternative | Callacy AI",
    seoDescription: "Considering a Goodcall alternative? Callacy AI skips the menu loops and handles calls the way a real receptionist would.",
    hero: {
      badge: "Built to Actually Talk Like Your Team",
      headlineHighlight: "Goodcall",
      headlineFull: "A More Conversational Alternative to Goodcall",
      savingsLine: "Skip the Menu Prompts, Get Real Answers",
      description: "Goodcall leans heavily on preset menu options and simple FAQ responses, which works for basic questions but falls short once a caller needs something more specific. Callacy holds an actual conversation, qualifies leads on the spot, and syncs everything straight into your CRM.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Try It Free",
    },
    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Menu-based answering",
      price: "$59",
      priceSuffix: "/month",
      bullets: [
        "Built around menu-style prompts and preset FAQ answers",
        "Struggles with questions that fall outside the preset options",
        "Lead qualification limited to basic form-style data capture",
        "CRM syncing available only on higher-tier plans",
      ],
      footnote: "Goodcall — $59/month",
    },
    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Handles open-ended conversations, not just preset menus",
        "Understands follow-up questions and unexpected requests",
        "Qualifies leads through natural conversation, not just a form",
        "CRM syncing included at every plan level",
      ],
    },
    simulator: {
      initialCallVolume: 450,
      avgCallMinutes: 1,
      bands: [{ maxMinutes: 100, cost: 59 }, { maxMinutes: 250, cost: 89 }, { maxMinutes: 450, cost: 129 }],
      overage: { fromMinutes: 450, baseCost: 129, perMinute: 0.29 },
      callacyFlatCost: 89,
    },
    sectionCopy: {
      switchHeading: "Why Teams Are Moving Past Goodcall",
      switchDescription: "Menu-driven AI tools cover the basics, but a few gaps tend to show up once real callers start asking real questions.",
      featureDescription: "Callacy is built to hold a real conversation from start to finish, not just walk callers through a menu.",
      stepsDescription: "Moving off Goodcall doesn't mean rebuilding your menu structure from scratch. Callacy is typically ready to take calls within a day.",
    },
    comparisonFeatures: [
      { name: "Open-ended conversation handling", description: "Understands questions beyond preset menu options", callacyHas: true, rubyHas: false, notes: "Goodcall: Limited" },
      { name: "Natural follow-up questions", description: "Keeps track of context through the call", callacyHas: true, rubyHas: false, notes: "Goodcall: Limited" },
      { name: "AI lead qualification", description: "Gathers detail through conversation, not just a form", callacyHas: true, rubyHas: false, notes: "Goodcall: Basic" },
      { name: "CRM integration", description: "Included at every plan level", callacyHas: true, rubyHas: false, notes: "Goodcall: Higher tier only" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "Goodcall: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "Goodcall: Menu-based" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Goodcall: Yes" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: true, notes: "Goodcall: Yes" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Goodcall: Limited" },
      { name: "Setup time", description: "Typically live within a day", callacyHas: true, rubyHas: false, notes: "Goodcall: A few days" },
    ],
    switchReasons: [
      { id: "menu-loops", title: "Callers Get Stuck in Menus", description: "When a question doesn't match a preset option, callers end up looping back to the same choices. Callacy just answers instead.", metric: "Real conversation", metricLabel: "No loops", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "lead-capture", title: "Shallow Lead Capture", description: "Basic form-style data collection misses the context a real conversation would surface. Callacy qualifies leads through natural dialogue.", metric: "Deeper", metricLabel: "Lead detail", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "crm-paywall", title: "CRM Sync Behind a Paywall", description: "Connecting to your CRM often requires a pricier plan. Callacy includes CRM syncing from the base tier.", metric: "CRM sync", metricLabel: "Included", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],
    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Follows the thread of a conversation naturally, answering follow-up questions instead of routing everything back to a fixed list of options.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments directly through your calendar, without needing to fit the request into a preset flow.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Understands what the caller actually needs and routes accordingly, even when the request doesn't map to an obvious category.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Sends caller details and conversation context into HubSpot, Salesforce, or your CRM of choice, included from the start.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A written recap of the full conversation lands in your inbox right after the call, not just a bullet list of menu selections.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Ready to hold a real conversation at any hour, not just walk someone through the same set of preset prompts.", iconName: "ShieldAlert" },
    ],
    steps: [
      { number: "01", title: "Forward Your Number", description: "Point your existing business line to Callacy, or set up a new number if you'd rather start clean.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Teach Callacy Your Business", description: "Share your services, pricing, and the kinds of questions customers actually ask, not just a list of menu options.", badge: "Step 2", details: "No developers or code required." },
      { number: "03", title: "Let Callacy Handle the Calls", description: "From here, Callacy holds real conversations, qualifies leads, and updates your CRM automatically as calls come in.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],
    faqs: [
      { question: "How is Callacy different from Goodcall if both use AI?", answer: "Goodcall relies mostly on preset menu prompts and basic FAQ responses. Callacy holds a genuine conversation, following context and answering questions that don't fit a fixed menu.", category: "General" },
      { question: "What happens if a caller asks something outside the usual options?", answer: "Callacy responds directly, using the details it has about your business, instead of looping the caller back through a menu.", category: "Features" },
      { question: "Does Callacy qualify leads better than a basic form?", answer: "Yes. Callacy gathers lead details through natural conversation, picking up context a static form would miss entirely.", category: "Features" },
      { question: "Is CRM syncing included, or is it a paid upgrade?", answer: "CRM syncing comes standard with every Callacy plan, with no need to move to a pricier tier.", category: "Integrations" },
      { question: "How long does switching from Goodcall take?", answer: "Most businesses are fully live within a day, including number setup and sharing your business details.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy operates under HIPAA and GDPR guidelines, keeping customer data and call records protected.", category: "Security" },
    ],
    finalCta: {
      badge: "Built to Actually Talk Like Your Team",
      heading: "Ready for an AI Receptionist That Actually Converses?",
      description: "Give Callacy a question that wouldn't fit in a phone menu, and hear the difference for yourself.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },
};

/** Slugs that currently have published data. */
export const ALTERNATIVE_SLUGS = Object.keys(ALTERNATIVES);

export function getAlternative(slug: string): AlternativeLandingData | null {
  return ALTERNATIVES[slug] ?? null;
}
