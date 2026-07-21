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
  /** Average minutes per call, used to convert call volume into billed minutes. */
  avgCallMinutes: number;
  /** Flat-cost bands, evaluated in order against total billed minutes. */
  bands: { maxMinutes: number; cost: number }[];
  /** Applied once minutes exceed the final band. */
  overage: { fromMinutes: number; baseCost: number; perMinute: number };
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
  "ruby-receptionists": {
    slug: "ruby-receptionists",
    competitor: "Ruby Receptionists",
    competitorShort: "Ruby Receptionist",

    seoTitle: "Best Ruby Receptionist Alternative | Callacy AI Receptionist",
    seoDescription:
      "Looking for a Ruby Receptionists alternative? Callacy answers every call on the first ring 24/7, books appointments, and syncs your CRM — without per-minute receptionist billing.",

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
};

/** Slugs that currently have published data. */
export const ALTERNATIVE_SLUGS = Object.keys(ALTERNATIVES);

export function getAlternative(slug: string): AlternativeLandingData | null {
  return ALTERNATIVES[slug] ?? null;
}
