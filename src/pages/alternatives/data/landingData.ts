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
    description: "An ultra-realistic, context-aware voice assistant customized for your brand. It speaks naturally, handles objections, and answers instantly.",
    iconName: "Bot",
    badge: "Most Popular"
  },
  {
    id: "booking",
    title: "Appointment Booking",
    description: "Connects securely with your booking calendar. Callacy directly checks open slots and schedules meetings on the call.",
    iconName: "Calendar"
  },
  {
    id: "routing",
    title: "Smart Call Routing",
    description: "Uses custom logic to qualify the caller. Urgencies are routed immediately to your phone, while general FAQs are handled autonomously.",
    iconName: "GitMerge"
  },
  {
    id: "crm",
    title: "CRM Integrations",
    description: "Syncs caller profiles, qualified status, and detailed call logs straight to HubSpot, Salesforce, Clio, or thousands of other tools.",
    iconName: "Database"
  },
  {
    id: "summaries",
    title: "Instant Summaries",
    description: "Immediately after the call, receive structured recaps, full audio recordings, parsed metadata, and actionable next steps via SMS, Slack, or email.",
    iconName: "FileText",
    badge: "AI Powered"
  },
  {
    id: "always-on",
    title: "24/7 Availability",
    description: "No sick days, shift handovers, or busy signals. Callacy handles up to 100 simultaneous calls effortlessly, ensuring zero leads go cold.",
    iconName: "ShieldAlert"
  }
];

export const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Connect your business number",
    description: "Simply forward your existing phone number to your designated Callacy number, or register a brand-new local or toll-free number through our dashboard.",
    badge: "Takes 2 Mins",
    details: "Works with landlines, VoIP, cell phones, and legacy PBX systems."
  },
  {
    number: "02",
    title: "Customize your AI receptionist",
    description: "Upload your existing business FAQ, connect your favorite calendar booking links, and define custom instructions for call transfer routing and lead qualification questions.",
    badge: "No Code Required",
    details: "Preview and test-call your AI assistant instantly in your browser before going live."
  },
  {
    number: "03",
    title: "Start answering every call automatically",
    description: "Callacy takes over background or after-hours call routing instantly. Get detailed transcripts, qualified logs, and synced appointments fed directly into your CRM.",
    badge: "100% Automated",
    details: "Watch your scheduling rate double while saving thousands of dollars in staff hours."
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
      badge: "The Intelligent Voice Answering Service Built for Scale",
      headlineHighlight: "Ruby Receptionist",
      savingsLine: "Callacy offers the same features for 75% OFF",
      description:
        "Why pay hundreds of dollars for limited human minutes and busy hold lines? Callacy handles 24/7 client booking, FAQ resolution, and smart lead routing instantly on the first ring—at 90% less cost than Ruby Receptionists.",
      trustBadges: ["No Credit Card Required", "Set Up in under 10 Minutes", "HIPAA / GDPR Compliant"],
    },

    competitorCard: {
      eyebrow: "Legacy Provider",
      badge: "Expensive Overage Fees",
      price: "$365",
      priceSuffix: "/mo starting plan",
      bullets: [
        "Limited to only 50 Receptionist Minutes per month.",
        "Massive overages of up to $3.40 per minute.",
        "Human hold times and transfer durations count against your active balance.",
        "No native real-time API or direct calendar scheduling without manual add-ons.",
      ],
      footnote: "Billing averages $7.30 per phone call",
    },

    callacyCard: {
      eyebrow: "The Modern Choice",
      ribbon: "PROVEN SAVINGS WINNER",
      price: "$49",
      priceSuffix: "/mo starting plan",
      bullets: [
        "Unlimited minutes included in standard plan options.",
        "No overages or surprise charges. Up to 90% cheaper monthly.",
        "Immediate first-ring answers 24/7/365 with absolutely zero queue waiting.",
        "Direct CRM syncing, Calendly booking, and automatic call summaries out of the box.",
      ],
    },

    simulator: {
      avgCallMinutes: 2.2,
      bands: [
        { maxMinutes: 50, cost: 365 },
        { maxMinutes: 100, cost: 715 },
        { maxMinutes: 200, cost: 1285 },
        { maxMinutes: 500, cost: 2875 },
      ],
      overage: { fromMinutes: 500, baseCost: 2875, perMinute: 3.1 },
    },

    comparisonFeatures: [
      {
        name: "24/7/365 Coverage",
        description: "Answering calls around the clock, including weekends, nights, and holidays.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby charges massive overage premiums for after-hours calls."
      },
      {
        name: "AI Receptionist",
        description: "Instant voice answers trained specifically on your business information.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby relies entirely on human receptionists who require script training."
      },
      {
        name: "No-Delay Response",
        description: "Calls answered on the very first ring, eliminating hold times and busy signals.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby calls experience queue delays during peak hours, causing hang-ups."
      },
      {
        name: "Appointment Booking",
        description: "Integrates with Calendly, Cal.com, Google Calendar, and HubSpot to book leads directly.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby charges extra for external integrations and manual calendar coordination."
      },
      {
        name: "Smart Call Routing",
        description: "Intelligently forwards urgent calls to your cell or specific team members.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby has manual transfer rules that frequently result in wrong routing."
      },
      {
        name: "Live Call Transfer",
        description: "Warm transfers of qualified leads based on real-time conversational context.",
        callacyHas: true,
        rubyHas: true,
        notes: "Ruby charges receptionist minutes during the entire transfer process."
      },
      {
        name: "CRM Integration",
        description: "Automated syncing of lead details directly into Salesforce, HubSpot, Zoho, or Clio.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby has limited direct CRM support and relies heavily on email recaps."
      },
      {
        name: "AI Lead Qualification",
        description: "Asks custom questions to pre-qualify leads before notifying your team.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby can only write down message details from a basic static intake sheet."
      },
      {
        name: "Instant Call Summaries",
        description: "Deep AI-generated summaries and call transcriptions delivered to SMS or email.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby provides basic brief manual text notes with human typo risks."
      },
      {
        name: "Multilingual Support",
        description: "Fluently answers, books, and qualifies leads in English, Spanish, and 20+ other languages.",
        callacyHas: true,
        rubyHas: false,
        notes: "Ruby charges extra recurring fees for bilingual receptionist services."
      }
    ],

    switchReasons: [
      {
        id: "costs",
        title: "Higher Monthly Costs",
        description: "Ruby's plans start at hundreds of dollars for just a few receptionist minutes. Every second they talk, put clients on hold, or coordinate with you drains your budget rapidly.",
        metric: "92% Save",
        metricLabel: "Cost reduction average",
        iconName: "TrendingUp",
        highlightColor: "text-red-600 bg-red-50 border-red-100"
      },
      {
        id: "hours",
        title: "Limited Business Hours",
        description: "Capturing leads shouldn't stop at 5 PM. While Ruby offers after-hours support, their pricing plans skyrocket for evening, weekend, and holiday receptionist coverage.",
        metric: "24/7/365",
        metricLabel: "Always-on availability",
        iconName: "Clock",
        highlightColor: "text-blue-600 bg-blue-50 border-blue-100"
      },
      {
        id: "manual",
        title: "Manual Call Handling",
        description: "Human queues lead to delays, wrong transfers, and high call drop rates. Script updates can take days to distribute, whereas Callacy updates instantly.",
        metric: "0s Wait",
        metricLabel: "Immediate call answers",
        iconName: "Zap",
        highlightColor: "text-amber-600 bg-amber-50 border-amber-100"
      }
    ],

    chooseCallacyFeatures: CHOOSE_CALLACY_FEATURES,
    steps: STEPS,

    faqs: [
      {
        question: "What is Callacy and how does it compare to Ruby Receptionists?",
        answer: "Callacy is an AI-powered voice answering service. While Ruby Receptionists relies on traditional, off-site human operators, Callacy uses ultra-realistic conversational AI. This means your calls are answered immediately on the first ring, 24/7/365, with zero hold times, at a fraction of the cost. Callacy also integrates directly with your booking software and CRMs, updating details in real-time.",
        category: "General"
      },
      {
        question: "How does the pricing comparison work?",
        answer: "Ruby Receptionists charges by 'Receptionist Minutes' (which includes hold times, greeting scripts, and manual transfer times), with plans starting around $365/month for only 50 minutes (additional minutes are up to $3.40/min). Callacy provides clean pricing tiers based on active call volume or unlimited packages starting as low as $49/month. You pay up to 90% less for equivalent or better support.",
        category: "Pricing"
      },
      {
        question: "Can Callacy forward calls to my actual cell phone?",
        answer: "Absolutely! Callacy supports intelligent call routing. You can set rules like: 'If the caller is an existing client with an emergency, route the call directly to my personal line.' For general inquiries, FAQ support, or booking calls, Callacy will handle it entirely on its own and send you an immediate transcript.",
        category: "Features"
      },
      {
        question: "Does it sound like a robot? Will my clients notice?",
        answer: "Not at all. Callacy uses cutting-edge, low-latency synthetic speech models with human-like breathing, professional tone, and natural inflections. It responds in less than 500 milliseconds, resulting in a fluid, natural conversation. Many customers don't even realize they're talking to an AI, appreciating the immediate support and helpfulness.",
        category: "Technology"
      },
      {
        question: "How long does it take to set up?",
        answer: "You can be fully set up in under 10 minutes. Simply create an account, paste or link your business FAQs/website, choose your AI's voice and greeting, and configure your routing guidelines. You can test your new assistant directly in your browser, then forward your current phone line when you're ready.",
        category: "Setup"
      },
      {
        question: "Is Callacy secure and HIPAA compliant?",
        answer: "Yes, Callacy takes security extremely seriously. All call recordings, transcripts, and database inputs are fully encrypted in transit and at rest. We support HIPAA-compliant options for medical practices, legal firms, and financial organizations, ensuring sensitive patient or client data is fully safeguarded.",
        category: "Security"
      }
    ],

    finalCta: {
      badge: "Special Introductory Pricing: Risk Free For 14 Days",
      heading: "Ready to Switch from Ruby Receptionists?",
      description:
        "See how Callacy helps businesses answer every call, book appointments, and automate customer conversations with an AI receptionist available 24/7. Join over 1,200 firms who cut calling overhead without losing the professional touch.",
      trustPoints: ["Instant Integration", "14-day absolute trial guarantee", "Keep your current business number"],
    },
  },
};

/** Slugs that currently have published data. */
export const ALTERNATIVE_SLUGS = Object.keys(ALTERNATIVES);

export function getAlternative(slug: string): AlternativeLandingData | null {
  return ALTERNATIVES[slug] ?? null;
}
