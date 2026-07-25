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

  "my-ai-front-desk": {
    slug: "my-ai-front-desk",
    competitor: "My AI Front Desk",
    competitorShort: "My AI Front Desk",

    seoTitle: "My AI Front Desk Alternative | Callacy AI",
    seoDescription: "Callacy AI is trained specifically on your business instead of a generic template, with guided setup and deeper CRM sync than My AI Front Desk.",

    hero: {
      badge: "Built Around Your Business, Not a Template",
      headlineHighlight: "My AI Front Desk",
      headlineFull: "A Better Alternative to My AI Front Desk",
      savingsLine: "Callacy Saves You Up to $360 a Year at Scale",
      description: "My AI Front Desk mostly hands you a template and leaves you to figure out the rest. Callacy learns your actual services, pricing, and tone, and someone walks you through setup, so you're not stuck configuring everything by yourself.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Self-serve template",
      price: "$16",
      priceSuffix: "/month",
      bullets: [
        "Setup relies on generic templates you configure yourself",
        "Limited guidance during onboarding",
        "Industry-specific scripts often need heavy manual editing",
        "CRM syncing limited to a short list of supported platforms",
      ],
      footnote: "My AI Front Desk — $16/month ($192/year)",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Trained directly on your specific business details",
        "Guided setup, with support through the entire process",
        "Scripts built around your actual services from day one",
        "CRM syncing works with a broad range of platforms",
      ],
    },

    simulator: {
      initialCallVolume: 400,
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 100, cost: 65 },
        { maxMinutes: 250, cost: 90 },
        { maxMinutes: 500, cost: 119 },
      ],
      overage: { fromMinutes: 500, baseCost: 119, perMinute: 0.3 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving Past My AI Front Desk",
      switchDescription: "Self-serve setup tools work fine for straightforward businesses, but a few gaps tend to surface once things get more specific.",
      featureDescription: "Callacy replaces the generic template with something actually built around how your business operates.",
      stepsDescription: "No generic template to edit on your own. Someone walks you through setup, and Callacy is ready to take calls within a day.",
    },

    comparisonFeatures: [
      { name: "Guided setup", description: "Support through the entire onboarding process", callacyHas: true, rubyHas: false, notes: "My AI Front Desk: Mostly self-serve" },
      { name: "Business-specific training", description: "Learns your actual services and pricing", callacyHas: true, rubyHas: false, notes: "My AI Front Desk: Generic templates" },
      { name: "Zero hold time", description: "Every call answered instantly", callacyHas: true, rubyHas: true, notes: "My AI Front Desk: Yes" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "My AI Front Desk: Yes" },
      { name: "Wide CRM compatibility", description: "Works with a broad range of CRMs", callacyHas: true, rubyHas: false, notes: "My AI Front Desk: Limited" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "My AI Front Desk: Limited" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "My AI Front Desk: Yes" },
      { name: "AI lead qualification", description: "Scores leads before they reach your team", callacyHas: true, rubyHas: false, notes: "My AI Front Desk: Basic" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: true, notes: "My AI Front Desk: Yes" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "My AI Front Desk: Add-on" },
    ],

    switchReasons: [
      { id: "configure-alone", title: "Left to Configure It Alone", description: "Generic templates mean you're doing most of the setup work yourself, often without much guidance. Callacy walks you through it.", metric: "Guided setup", metricLabel: "Top reason for switching", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "generic-scripts", title: "Scripts That Don't Quite Fit", description: "Templates built for a general business rarely match specific services or pricing exactly. Callacy is trained on your actual details.", metric: "Built around your business", metricLabel: "Tailored, not templated", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "limited-crm", title: "Limited CRM Options", description: "Only a short list of CRMs are supported out of the box, so some setups need workarounds. Callacy connects more broadly by default.", metric: "Wider CRM compatibility", metricLabel: "More connections by default", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Learns your specific services, pricing, and tone during setup, so it sounds accurate from the first call instead of a general-purpose script.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments directly through your calendar, without any template to adjust first.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Understands what a caller actually needs and routes it correctly, even for requests that don't fit a generic category.", iconName: "GitMerge" },
      { id: "crm", title: "Wide CRM Integrations", description: "Connects with a broad set of CRMs by default, so you're not stuck working around a short supported list.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap of every call lands in your inbox right after it ends, with details specific to what was actually discussed.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Answers calls at any hour, with the same tailored responses whether it's the middle of the day or the middle of the night.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Connect Your Number", description: "Forward your existing business line to Callacy, or set up a new number if you'd rather start fresh.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Walk Through Setup Together", description: "Share your services, pricing, and tone with guided support, so nothing gets left half-finished.", badge: "Step 2", details: "Guided setup, not a template to edit alone." },
      { number: "03", title: "Go Live", description: "Callacy starts answering every call, handling bookings and questions while keeping your CRM updated automatically.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "How is Callacy different from My AI Front Desk if both are AI receptionists?", answer: "My AI Front Desk relies mostly on a self-serve template you configure on your own. Callacy is trained directly on your business details, with guided support through setup.", category: "General" },
      { question: "Do I have to configure everything myself?", answer: "No. Setup is guided, so you're not left figuring out a generic template alone.", category: "Setup" },
      { question: "Will the AI sound generic, like a template?", answer: "No. Callacy is trained on your actual services, pricing, and tone, so responses reflect your business specifically.", category: "Technology" },
      { question: "Does Callacy support more CRMs than My AI Front Desk?", answer: "Yes. Callacy connects with a wider range of CRMs by default, without needing a workaround for less common platforms.", category: "Integrations" },
      { question: "How long does setup take?", answer: "Most businesses are fully live within a day, with support throughout the process.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy follows HIPAA and GDPR standards, keeping customer data and call records protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Built Around Your Business, Not a Template",
      heading: "Ready for an AI Receptionist Built Around You?",
      description: "Skip the generic template. See how Callacy sounds when it's trained on your actual business.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "phonely": {
    slug: "phonely",
    competitor: "Phonely",
    competitorShort: "Phonely",

    seoTitle: "Phonely Alternative | Callacy AI Virtual Receptionist",
    seoDescription: "Callacy AI bundles CRM sync, call recording, and multi-line support into one flat price, no add-ons stacking on top like Phonely charges.",

    hero: {
      badge: "Everything Included, Nothing Tacked On",
      headlineHighlight: "Phonely",
      headlineFull: "A More Complete Alternative to Phonely",
      savingsLine: "Save Up to $480 a Year Once the Add-Ons Are Added Up",
      description: "Phonely looks affordable at first glance, but the price climbs fast once you add the things most businesses actually need, CRM sync, call recording, multi-line support. Callacy includes all of that from day one, at one flat monthly price.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Add-ons stack up",
      price: "$33",
      priceSuffix: "/month",
      bullets: [
        "Base plan covers only basic call answering",
        "CRM sync, call recording, and multi-line support cost extra",
        "Real cost often lands closer to $129/month once fully equipped",
        "Feature availability varies depending on which add-ons you pick",
      ],
      footnote: "Phonely — $33/month (base plan)",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "CRM sync, call recording, and multi-line support all included",
        "One flat price, no add-on menu to work through",
        "Everything set up together from the start",
        "No surprise jump once you actually need the full feature set",
      ],
    },

    simulator: {
      initialCallVolume: 400,
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 100, cost: 69 },
        { maxMinutes: 250, cost: 99 },
        { maxMinutes: 500, cost: 129 },
      ],
      overage: { fromMinutes: 500, baseCost: 129, perMinute: 0.3 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving Past Phonely",
      switchDescription: "A low starting price can be a little misleading once you see what's actually included. Here's what tends to come up.",
      featureDescription: "Callacy doesn't split its features across a menu of add-ons. Everything ships together, from the first day you're live.",
      stepsDescription: "No add-on menu to sort through first. Most businesses have the complete Callacy setup running the same day they sign up.",
    },

    comparisonFeatures: [
      { name: "Included in base price", description: "No extra charges for core features", callacyHas: true, rubyHas: false, notes: "Phonely: No" },
      { name: "CRM integration", description: "Bundled in every plan", callacyHas: true, rubyHas: false, notes: "Phonely: Add-on" },
      { name: "Call recording", description: "Included by default", callacyHas: true, rubyHas: false, notes: "Phonely: Add-on" },
      { name: "Multi-line support", description: "No separate fee", callacyHas: true, rubyHas: false, notes: "Phonely: Add-on" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "Phonely: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "Phonely: Limited" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Phonely: Yes" },
      { name: "AI lead qualification", description: "Scores leads before they reach your team", callacyHas: true, rubyHas: false, notes: "Phonely: Limited" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: false, notes: "Phonely: Add-on" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Phonely: Add-on" },
    ],

    switchReasons: [
      { id: "add-ons", title: "The Add-Ons Add Up", description: "CRM sync, call recording, and multi-line support all sit behind separate charges, so the real monthly cost ends up well above the advertised price.", metric: "One price, everything in it", metricLabel: "Top reason for switching", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "inconsistent", title: "Feature Availability Feels Inconsistent", description: "Which features you get depends on which add-ons you've picked, so two businesses on Phonely can end up with pretty different setups.", metric: "Same full feature set for everyone", metricLabel: "No add-on lottery", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "piecing", title: "Piecing It Together Yourself", description: "Choosing the right combination of add-ons takes some trial and error before the setup actually fits. Callacy comes complete from the start.", metric: "Set up once, done", metricLabel: "Complete from day one", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained on your business from the start, answering calls naturally without needing an upgraded plan to sound complete.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments straight through your calendar, included in the base setup.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Reads the purpose of a call and routes it correctly, across multiple lines if your business needs that, with no separate fee involved.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Syncs caller details and call history into HubSpot, Salesforce, or your CRM of choice, bundled in from day one.", iconName: "Database" },
      { id: "summaries", title: "Call Recording and Instant Summaries", description: "Every call is recorded and summarized automatically, so nothing depends on picking the right add-on tier.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Answers calls around the clock, with the full feature set active no matter the time of day.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Bring Your Number Over", description: "Forward your existing business line to Callacy, or grab a new number if you'd rather start fresh.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Tell Callacy About Your Business", description: "Share your services, pricing, and how you'd like calls handled. Everything, including CRM sync and call recording, comes standard.", badge: "Step 2", details: "Full feature set included, no add-ons to pick." },
      { number: "03", title: "Go Live", description: "Callacy starts answering calls right away, with the full feature set active from the very first one.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "Why switch to Callacy if Phonely's starting price is lower?", answer: "Phonely's base price only covers basic call answering. Once you add CRM sync, call recording, and multi-line support, the real monthly cost often ends up higher than Callacy's single flat rate, which includes all of it already.", category: "Pricing" },
      { question: "Do I need to pick and choose which features I want?", answer: "No. Every Callacy plan includes the same full feature set, so there's no add-on menu to work through.", category: "General" },
      { question: "Is call recording included, or is that extra?", answer: "It's included. Call recording comes standard with every Callacy plan, no upgrade required.", category: "Features" },
      { question: "Can Callacy handle more than one phone line?", answer: "Yes. Multi-line support is part of the base plan, not a separate charge.", category: "Features" },
      { question: "How long does it take to get set up?", answer: "Most businesses are fully live within a day, with every feature active from the start.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy is built to HIPAA and GDPR standards, so customer data and call records stay protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Everything Included, Nothing Tacked On",
      heading: "Ready to Stop Paying for Add-Ons?",
      description: "See what Callacy includes from day one, no upgrade path required to get the features you actually need.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "rosie-ai": {
    slug: "rosie-ai",
    competitor: "Rosie AI",
    competitorShort: "Rosie AI",

    seoTitle: "Rosie AI Alternative | Callacy AI",
    seoDescription: "Callacy AI costs less than Rosie AI and works across any type of business, not just home service calls. See how much you'd save.",

    hero: {
      badge: "Built for Any Business, Not Just One Industry",
      headlineHighlight: "Rosie AI",
      headlineFull: "A More Affordable Alternative to Rosie AI",
      savingsLine: "Save $720 a Year Switching From Rosie AI",
      description: "Rosie AI works well if you're running a home service business, but the price stays high whether you need that specific setup or not. Callacy costs less every month and adapts to how your business actually operates, whatever industry you're in.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Premium for one use case",
      price: "$149",
      priceSuffix: "/month",
      bullets: [
        "Priced around dispatch-style workflows for home service calls",
        "Less flexible if your business doesn't fit that specific mold",
        "Higher monthly cost regardless of call volume",
        "Setup leans toward one particular use case",
      ],
      footnote: "Rosie AI — $149/month ($1,788/year)",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Built to adapt to whatever kind of business you run",
        "Costs $60 less every month, no matter your industry",
        "Same full feature set whether you're in services, retail, or anything else",
        "Trained specifically on how your business works, not one fixed workflow",
      ],
    },

    simulator: {
      initialCallVolume: 400,
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 500, cost: 149 },
      ],
      overage: { fromMinutes: 500, baseCost: 149, perMinute: 0.3 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving On From Rosie AI",
      switchDescription: "Rosie AI does its job well within a specific niche, but that focus comes with a couple of trade-offs.",
      featureDescription: "Callacy delivers the same reliable call handling Rosie AI offers, without charging a premium for a narrower focus.",
      stepsDescription: "No dispatch-style workflow to configure first. Callacy is typically answering calls the same day you sign up.",
    },

    comparisonFeatures: [
      { name: "Monthly price", description: "Lower cost, same core capability", callacyHas: true, rubyHas: false, notes: "Rosie AI: $149" },
      { name: "Works across industries", description: "Not locked into one type of business", callacyHas: true, rubyHas: false, notes: "Rosie AI: Limited" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "Rosie AI: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: true, notes: "Rosie AI: Yes" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Rosie AI: Yes" },
      { name: "CRM integration", description: "Works with major CRMs by default", callacyHas: true, rubyHas: false, notes: "Rosie AI: Limited" },
      { name: "AI lead qualification", description: "Scores leads before they reach your team", callacyHas: true, rubyHas: false, notes: "Rosie AI: Limited" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: true, notes: "Rosie AI: Yes" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Rosie AI: Add-on" },
      { name: "Setup flexibility", description: "Adapts to your specific business model", callacyHas: true, rubyHas: false, notes: "Rosie AI: Built for one use case" },
    ],

    switchReasons: [
      { id: "premium-niche", title: "Paying a Premium for One Use Case", description: "The pricing reflects a setup built mainly for home service dispatching, so businesses outside that mold end up paying for a fit they don't fully need.", metric: "$720 saved a year", metricLabel: "Top reason for switching", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "adapt", title: "Less Room to Adapt", description: "Businesses that don't run like a typical service company can find the workflow a bit rigid. Callacy adjusts to your actual setup instead.", metric: "Works for any business type", metricLabel: "Flexible by design", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "extras", title: "Fewer Built-In Extras", description: "Features like broader CRM syncing and multilingual support aren't always part of the base plan. Callacy includes them from the start.", metric: "More included as standard", metricLabel: "Nothing held back", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained on your specific business, whatever that looks like, so it sounds accurate whether you run a service company, a clinic, or a retail shop.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments directly through your calendar, without needing a dispatch-style setup to work properly.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Understands what a caller needs and routes it correctly, regardless of what type of business is on the other end.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Connects with a wide range of CRMs by default, so your setup isn't limited to a short supported list.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap of every call arrives in your inbox right after it ends, no matter the industry or call type.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Answers calls at any hour, with the same reliable performance whether it's a routine day or your busiest stretch of the year.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Point Your Number to Callacy", description: "Forward your existing business line over, or pick up a new number if that works better for your setup.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Tell Callacy How Your Business Runs", description: "Share your services, pricing, and how you'd like calls handled, whatever your industry looks like.", badge: "Step 2", details: "Works for any business type." },
      { number: "03", title: "Switch It On", description: "Callacy takes every call from here, handling bookings and questions while your CRM stays updated in real time.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "How much would I actually save switching from Rosie AI to Callacy?", answer: "Rosie AI runs $149 a month, or $1,788 a year. Callacy runs $89 a month, or $1,068 a year, which works out to $720 in savings annually.", category: "Pricing" },
      { question: "Does Callacy work if my business isn't a home service company?", answer: "Yes. Callacy is built to adapt to whatever kind of business you run, not just one specific use case.", category: "General" },
      { question: "Will I lose any features by switching?", answer: "Most businesses find Callacy includes more as standard, like broader CRM syncing and multilingual support, rather than fewer.", category: "Features" },
      { question: "Can Callacy transfer calls to my real phone?", answer: "Yes, in real time. Whenever a caller needs a real person, Callacy connects them to you or your team right away.", category: "Features" },
      { question: "How long does setup take?", answer: "Most businesses are fully live within a day, with your business details in place from the start.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy is built around HIPAA and GDPR requirements, so customer data and call records stay protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Built for Any Business, Not Just One Industry",
      heading: "Ready to Save $720 a Year?",
      description: "See how Callacy handles your calls just as well as Rosie AI, for $60 less every month.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "synthflow-ai": {
    slug: "synthflow-ai",
    competitor: "Synthflow",
    competitorShort: "Synthflow",

    seoTitle: "Synthflow Alternative | Callacy AI",
    seoDescription: "Callacy AI answers calls out of the box for a fraction of Synthflow's enterprise pricing. See how much you could save every year.",

    hero: {
      badge: "Ready to Answer Calls, No Build Required",
      headlineHighlight: "Synthflow",
      headlineFull: "A Better Alternative to Synthflow",
      savingsLine: "Save Roughly $28,932 a Year Switching to Callacy",
      description: "Synthflow is built for teams who want to design and configure their own voice AI agents from scratch, and the enterprise pricing reflects that. Callacy comes ready to answer calls right away, with no development work needed, at a fraction of the cost.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Enterprise build platform",
      price: "$2,500",
      priceSuffix: "/month",
      bullets: [
        "Priced for teams building and customizing their own voice agents",
        "Often requires engineering time to configure and maintain",
        "Enterprise-level pricing regardless of your actual call volume",
        "Built more for developers than for a business that just wants calls answered",
      ],
      footnote: "Synthflow — around $2,500/month ($30,000/year)",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Ready to answer calls immediately, no build process involved",
        "No engineering time needed to get set up",
        "One flat price that fits a business, not a development team",
        "Trained on your business details in a single setup session",
      ],
    },

    simulator: {
      initialCallVolume: 400,
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 500, cost: 2500 },
      ],
      overage: { fromMinutes: 500, baseCost: 2500, perMinute: 1 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving Away From Synthflow",
      switchDescription: "Synthflow is a strong option if you have a team ready to build a custom voice agent. Most businesses just want their calls answered, and that gap tends to show up fast.",
      featureDescription: "Callacy gives you the reliability of a custom-built voice agent, without the development time or the enterprise price tag.",
      stepsDescription: "No custom agent to design or test. Setup usually finishes in hours, not weeks.",
    },

    comparisonFeatures: [
      { name: "Ready out of the box", description: "No build process required to start answering calls", callacyHas: true, rubyHas: false, notes: "Synthflow: No" },
      { name: "No engineering needed", description: "Setup handled without developer involvement", callacyHas: true, rubyHas: false, notes: "Synthflow: Limited" },
      { name: "Flat business pricing", description: "Priced for a business, not a development budget", callacyHas: true, rubyHas: false, notes: "Synthflow: No" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: false, notes: "Synthflow: Depends on build" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "Synthflow: Depends on build" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: false, notes: "Synthflow: Depends on build" },
      { name: "CRM integration", description: "Works with major CRMs by default", callacyHas: true, rubyHas: false, notes: "Synthflow: Depends on build" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: false, notes: "Synthflow: Depends on build" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Synthflow: Depends on build" },
      { name: "Setup time", description: "Typically live within a day", callacyHas: true, rubyHas: false, notes: "Synthflow: Weeks, depending on scope" },
    ],

    switchReasons: [
      { id: "enterprise-price", title: "Paying Enterprise Prices for Basic Needs", description: "The pricing is built around custom agent development, so a business that just wants reliable call answering ends up paying far more than it needs to.", metric: "$28,932 saved a year", metricLabel: "Top reason for switching", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "engineering", title: "Engineering Time Required", description: "Getting a working setup often means dedicating developer hours to configuration and testing. Callacy skips that step entirely.", metric: "Live without writing code", metricLabel: "No developers needed", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "launch", title: "Slower Time to Launch", description: "Building a custom agent from scratch takes real time before it's ready. Callacy is typically answering calls the same day you sign up.", metric: "Set up in a day, not weeks", metricLabel: "Fast to launch", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained on your specific business during setup, so it sounds accurate and consistent without any custom development work.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments directly through your calendar, working the moment you go live.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Understands what a caller needs and routes it correctly, already configured rather than something you have to build.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Connects with HubSpot, Salesforce, and other major CRMs out of the box, with no custom integration work required.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap of every call lands in your inbox right after it ends, active from the first day.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Answers calls at any hour, with the same reliable setup whether it's day one or month twelve.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Bring Your Number Over", description: "Forward your existing business line to Callacy, or set up a new number if you'd rather start fresh.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Share Your Business Details", description: "Add your services, pricing, and how you'd like calls handled. Callacy uses this to start sounding accurate right away.", badge: "Step 2", details: "No custom agent to build or test." },
      { number: "03", title: "Go Live", description: "Callacy starts taking calls immediately, handling bookings and questions while keeping your CRM updated in real time.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "How much would switching from Synthflow to Callacy actually save?", answer: "Synthflow's enterprise pricing runs around $30,000 a year. Callacy costs $1,068 a year, which works out to roughly $28,932 in savings annually.", category: "Pricing" },
      { question: "Do I need a developer to set Callacy up?", answer: "No. Callacy is ready to answer calls after a short setup session, with no custom build or engineering work required.", category: "Setup" },
      { question: "Is Callacy a good fit if I don't have a technical team?", answer: "Yes. Callacy is built for businesses that want reliable call answering without needing to design or maintain a custom voice agent.", category: "General" },
      { question: "Can Callacy transfer calls to my real phone?", answer: "Yes, right away. If a call needs a real person, Callacy connects it to you or your team without any delay.", category: "Features" },
      { question: "How long does setup take?", answer: "Most businesses are fully live within a day, compared to the weeks a custom build can take.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy is built to HIPAA and GDPR standards, keeping customer data and call records protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Ready to Answer Calls, No Build Required",
      heading: "Ready to Save Nearly $29,000 a Year?",
      description: "See how Callacy answers calls reliably from day one, without the enterprise price tag or the build time.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "upfirst": {
    slug: "upfirst",
    competitor: "Upfirst",
    competitorShort: "Upfirst",

    seoTitle: "Upfirst Alternative | Callacy AI",
    seoDescription: "Callacy AI charges one flat monthly rate with no per-call fees, unlike Upfirst's dollar-per-extra-call pricing. See what you'd actually pay.",

    hero: {
      badge: "One Flat Rate, No Per-Call Surprises",
      headlineHighlight: "Upfirst",
      headlineFull: "A More Predictable Alternative to Upfirst",
      savingsLine: "Save Roughly $3,251 a Year Switching From Upfirst",
      description: "Upfirst starts at a reasonable base rate, but every call past your plan's allowance adds another dollar to the bill. Once your call volume picks up, that extra charge stacks up fast. Callacy runs on one flat monthly price, so your bill looks the same whether it's a slow week or your busiest one yet.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "$1 per extra call",
      price: "$59.95",
      priceSuffix: "/month",
      bullets: [
        "Base rate looks affordable on its own",
        "Every call past the included allowance adds a dollar to your bill",
        "Costs become harder to predict as call volume grows",
        "A busy month can push the total well past the advertised rate",
      ],
      footnote: "Upfirst — $59.95/month, plus $1 per additional call",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "One flat rate, no per-call charges to track",
        "Your bill stays the same no matter how many calls come in",
        "No surprise total at the end of a busy month",
        "Easier to budget for, since the price never shifts",
      ],
    },

    simulator: {
      initialCallVolume: 400,
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 100, cost: 59.95 },
      ],
      overage: { fromMinutes: 100, baseCost: 59.95, perMinute: 1 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving Past Upfirst",
      switchDescription: "A low starting price can look appealing until the per-call charges start showing up on the invoice. Here's what tends to come up.",
      featureDescription: "Callacy handles unlimited call volume without turning your invoice into a moving target.",
      stepsDescription: "No per-call math to keep track of. Callacy usually starts taking calls within hours of signing up.",
    },

    comparisonFeatures: [
      { name: "Flat monthly pricing", description: "No per-call charges once you go over a limit", callacyHas: true, rubyHas: false, notes: "Upfirst: No" },
      { name: "Predictable billing", description: "Same total every month, regardless of volume", callacyHas: true, rubyHas: false, notes: "Upfirst: Limited" },
      { name: "Unlimited calls", description: "No cap that triggers extra fees", callacyHas: true, rubyHas: false, notes: "Upfirst: No" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "Upfirst: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: false, notes: "Upfirst: Limited" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Upfirst: Yes" },
      { name: "CRM integration", description: "Works with major CRMs by default", callacyHas: true, rubyHas: false, notes: "Upfirst: Limited" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: true, notes: "Upfirst: Yes" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Upfirst: Add-on" },
      { name: "Setup time", description: "Typically live within a day", callacyHas: true, rubyHas: false, notes: "Upfirst: Varies" },
    ],

    switchReasons: [
      { id: "changing-bill", title: "The Bill Changes Every Month", description: "Once call volume passes the included allowance, each extra call adds a dollar, so the total is never quite the same two months in a row.", metric: "Same price, every month", metricLabel: "Top reason for switching", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "growth-cost", title: "Growth Gets Expensive", description: "The more your business grows and the more calls come in, the more those per-call charges pile up. Callacy stays flat no matter how busy things get.", metric: "No cost penalty for growth", metricLabel: "Flat as you scale", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "budget", title: "Hard to Budget For", description: "Without a fixed monthly number, planning ahead becomes a bit of a guessing game. Callacy gives you one number to work with.", metric: "One predictable price", metricLabel: "Easy to plan around", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained on your specific business, answering every call the same way whether it's your tenth call of the month or your four hundredth.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments directly through your calendar, with no per-call charge attached to any of it.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Reads the purpose of each call and routes it correctly, no matter how many calls come in that day.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Logs caller details and call history into HubSpot, Salesforce, or your CRM of choice, included in the flat monthly price.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap of every call lands in your inbox right after it ends, with no extra charge per summary.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Answers calls at any hour, with the same flat pricing whether call volume is light or heavy that month.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Forward Your Business Line", description: "Point your existing number to Callacy, or claim a fresh one if that fits your setup better.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Walk Callacy Through Your Business", description: "Give it your services, pricing, and preferred way of handling calls, so responses sound accurate from the very first ring.", badge: "Step 2", details: "Accurate answers from the first call." },
      { number: "03", title: "Go Live", description: "Callacy starts answering every call immediately, at the same flat rate no matter how many calls come in that month.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "How does Upfirst's per-call pricing actually work?", answer: "Upfirst charges a base monthly rate, then adds a dollar for every call past the plan's included allowance. The more calls you get, the higher your bill climbs above the base price.", category: "Pricing" },
      { question: "Will my Callacy bill ever go up because of call volume?", answer: "No. Callacy's monthly price stays the same no matter how many calls come in, since there's no per-call charge built into the plan.", category: "Pricing" },
      { question: "How much could switching actually save me?", answer: "It depends on your call volume, but once you're regularly going past Upfirst's included allowance, the savings from Callacy's flat rate can add up to several thousand dollars a year.", category: "General" },
      { question: "Can Callacy transfer calls to my real phone?", answer: "Yes. A live call can be handed to you or a teammate the moment it's needed, no delay involved.", category: "Features" },
      { question: "How long does setup take?", answer: "Getting live typically takes less than a day, starting with number forwarding and a short business overview.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy follows HIPAA and GDPR standards, so customer data and call records stay protected.", category: "Security" },
    ],

    finalCta: {
      badge: "One Flat Rate, No Per-Call Surprises",
      heading: "Ready for a Bill That Doesn't Change Every Month?",
      description: "See how Callacy handles every call for one flat price, with nothing extra added on.",
      trustPoints: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },
  },

  "callbird-ai": {
    slug: "callbird-ai",
    competitor: "Callbird",
    competitorShort: "Callbird",

    seoTitle: "Callbird Alternative | Callacy AI",
    seoDescription: "Callacy AI focuses on answering calls well, without the outbound campaign tools driving up Callbird's price. See how much you'd save every year.",

    hero: {
      badge: "Built to Answer Calls, Not Run Campaigns",
      headlineHighlight: "Callbird",
      headlineFull: "A More Focused Alternative to Callbird",
      savingsLine: "Save $1,920 a Year Switching From Callbird",
      description: "Callbird bundles in outbound calling and campaign tools that sales teams love, but if all you need is someone to answer the phone and book appointments, you're paying for a lot you won't touch. Callacy sticks to doing inbound reception really well, at a price that reflects that.",
      trustBadges: ["No credit card needed", "Live in under 15 minutes", "HIPAA and GDPR ready"],
      ctaText: "Start Your Free Trial",
    },

    competitorCard: {
      eyebrow: "The Old Way",
      badge: "Bundled sales platform",
      price: "$249",
      priceSuffix: "/month",
      bullets: [
        "Priced around a full suite that includes outbound campaign tools",
        "Useful if you're running sales outreach, less so if you just need reception",
        "Higher monthly cost even for businesses that only need inbound calls answered",
        "Setup often involves more configuration than a simple receptionist needs",
      ],
      footnote: "Callbird — $249/month ($2,988/year)",
    },

    callacyCard: {
      eyebrow: "Most Businesses Pick This",
      ribbon: "START SAVING TODAY",
      price: "$89",
      priceSuffix: "/month",
      bullets: [
        "Focused entirely on answering calls and booking appointments well",
        "Costs $160 less every month for businesses that don't need outbound tools",
        "Simple setup built around reception, not a full campaign platform",
        "Trained on your business details in a single session",
      ],
    },

    simulator: {
      initialCallVolume: 400,
      avgCallMinutes: 1,
      bands: [
        { maxMinutes: 500, cost: 249 },
      ],
      overage: { fromMinutes: 500, baseCost: 249, perMinute: 0.5 },
      callacyFlatCost: 89,
    },

    sectionCopy: {
      switchHeading: "Why Teams Are Moving On From Callbird",
      switchDescription: "Callbird works well for sales-heavy teams running outbound campaigns, but that focus adds cost for businesses that just need someone answering the phone.",
      featureDescription: "Callacy focuses on doing reception well, without charging you for a broader platform you didn't ask for.",
      stepsDescription: "No campaign platform to configure first. Most businesses have Callacy answering calls the same day they sign up.",
    },

    comparisonFeatures: [
      { name: "Monthly price", description: "Lower cost for businesses focused on reception", callacyHas: true, rubyHas: false, notes: "Callbird: $249" },
      { name: "Built for inbound reception", description: "No unused outbound tools in the price", callacyHas: true, rubyHas: false, notes: "Callbird: Bundled regardless" },
      { name: "Appointment booking", description: "Real-time calendar sync", callacyHas: true, rubyHas: true, notes: "Callbird: Yes" },
      { name: "Smart call routing", description: "Understands intent and routes automatically", callacyHas: true, rubyHas: true, notes: "Callbird: Yes" },
      { name: "Live call transfer", description: "Escalates to a real person in seconds", callacyHas: true, rubyHas: true, notes: "Callbird: Yes" },
      { name: "CRM integration", description: "Works with major CRMs by default", callacyHas: true, rubyHas: true, notes: "Callbird: Yes" },
      { name: "AI lead qualification", description: "Scores leads before they reach your team", callacyHas: true, rubyHas: true, notes: "Callbird: Yes" },
      { name: "Instant call summaries", description: "Full recap after every call", callacyHas: true, rubyHas: true, notes: "Callbird: Yes" },
      { name: "Setup simplicity", description: "Built specifically around reception", callacyHas: true, rubyHas: false, notes: "Callbird: More configuration involved" },
      { name: "Multilingual support", description: "Included across all plans", callacyHas: true, rubyHas: false, notes: "Callbird: Add-on" },
    ],

    switchReasons: [
      { id: "unused-tools", title: "Paying for Tools You Don't Use", description: "Outbound campaign features are part of the package whether you use them or not, which pushes the price higher than a simple receptionist really needs to cost.", metric: "$1,920 saved a year", metricLabel: "Top reason for switching", iconName: "TrendingUp", highlightColor: "text-red-600 bg-red-50 border-red-100" },
      { id: "setup", title: "More Setup Than Necessary", description: "Getting the full platform configured takes more time than setting up a straightforward call answering service.", metric: "Simple setup, built for reception", metricLabel: "Less to configure", iconName: "Clock", highlightColor: "text-blue-600 bg-blue-50 border-blue-100" },
      { id: "sales-pricing", title: "Priced Like a Sales Platform", description: "The cost reflects a broader toolset, so a business that only wants reception ends up paying sales-platform rates for a receptionist's job.", metric: "Priced for the job you actually need", metricLabel: "No platform premium", iconName: "Zap", highlightColor: "text-amber-600 bg-amber-50 border-amber-100" },
    ],

    chooseCallacyFeatures: [
      { id: "ai-recep", title: "AI Receptionist", description: "Trained on your specific business, so calls get handled accurately without needing a larger sales platform behind it.", iconName: "Bot", badge: "Most Popular" },
      { id: "booking", title: "Appointment Booking", description: "Books, reschedules, and confirms appointments directly through your calendar, ready the moment you go live.", iconName: "Calendar" },
      { id: "routing", title: "Smart Call Routing", description: "Reads the purpose of a call and routes it to the right place, with no extra configuration tied to outbound campaigns.", iconName: "GitMerge" },
      { id: "crm", title: "CRM Integrations", description: "Connects with HubSpot, Salesforce, and other major CRMs by default, so caller details flow in automatically.", iconName: "Database" },
      { id: "summaries", title: "Instant Summaries", description: "A clear written recap of every call lands in your inbox right after it ends, focused purely on what came in, not what went out.", iconName: "FileText", badge: "AI Powered" },
      { id: "always-on", title: "24/7 Availability", description: "Answers calls at any hour, with a setup built specifically for reception rather than a full sales toolkit.", iconName: "ShieldAlert" },
    ],

    steps: [
      { number: "01", title: "Forward Your Business Line", description: "Point your existing number to Callacy, or claim a new one if that fits your setup better.", badge: "Step 1", details: "Keep your current number or choose a new one." },
      { number: "02", title: "Walk Callacy Through Your Business", description: "Share your services, pricing, and preferred way of handling calls, so it sounds accurate from the very first ring.", badge: "Step 2", details: "Accurate answers from the first call." },
      { number: "03", title: "Go Live", description: "Callacy starts answering calls right away, focused entirely on reception, with nothing extra to configure.", badge: "Step 3", details: "Full setup usually takes less than a day." },
    ],

    faqs: [
      { question: "How much would switching from Callbird to Callacy actually save?", answer: "Callbird runs $249 a month, or $2,988 a year. Callacy runs $89 a month, or $1,068 a year, which comes out to $1,920 in savings annually.", category: "Pricing" },
      { question: "Do I lose any reception features by switching from Callbird?", answer: "No. Callacy handles appointment booking, call routing, CRM syncing, and lead qualification just as well, without the outbound campaign tools you may not use.", category: "Features" },
      { question: "Is Callbird a bad option?", answer: "Not at all, it's a solid choice if you're running outbound sales campaigns alongside reception. Callacy is built for businesses that mainly need calls answered well.", category: "General" },
      { question: "Can Callacy transfer calls to my real phone?", answer: "Absolutely. Whenever a caller needs a real person, Callacy passes the call to you or your team right away.", category: "Features" },
      { question: "How long does setup take?", answer: "Most businesses are fully live within a day, from number forwarding to your first answered call.", category: "Setup" },
      { question: "Is Callacy secure and compliant?", answer: "Yes. Callacy is built around HIPAA and GDPR requirements, keeping customer data and call records protected.", category: "Security" },
    ],

    finalCta: {
      badge: "Built to Answer Calls, Not Run Campaigns",
      heading: "Ready to Save $1,920 a Year?",
      description: "See how Callacy handles your calls just as well as Callbird, without paying for tools you don't need.",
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
