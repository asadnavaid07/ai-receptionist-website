/**
 * Competitor pricing researched from each provider's public pricing page (or, where a
 * provider does not publish rates, from indexed third-party reporting) in July 2026.
 *
 * Annual figures are monthly x 12 unless the provider publishes an annual price.
 * Providers change plans and allowances often — treat these as directional and
 * verify against `source` before quoting them to a customer.
 */

export type RowTone = "save" | "match" | "tradeoff";
export type RowGroup = "human" | "ai";

export interface PriceRow {
  name: string;
  group: RowGroup;
  monthly: string;
  annual: string;
  included: string;
  /** How Callacy compares — honest, not "cheaper than everything". */
  verdict: string;
  tone: RowTone;
  /** Surfaced as a small amber warning under the name. */
  caveat?: string;
  source: string;
  /**
   * Dedicated Callacy-vs page, when one exists. There are no per-competitor
   * "/x-alternative" pages yet, so rows without this deep-link to the price
   * table on /comparison rather than to a 404.
   */
  comparisonHref?: string;
  /**
   * Slug of a dedicated /alternative/:slug landing page, when published.
   * The alternatives directory cards prefer this over comparisonHref, since
   * those cards read "<name> Alternative". Add the slug here once its entry
   * exists in src/pages/alternatives/data/landingData.ts.
   */
  alternativeSlug?: string;
  /** Short label for the alternatives directory, e.g. "Smith.ai". */
  shortName?: string;
}

/** Callacy US Starter — kept in sync with COUNTRY_CONFIGS.us in src/lib/country-pricing.ts */
export const callacyRow = {
  name: "Callacy",
  monthly: "$89/mo",
  annual: "$890/year",
  included: "Full front office — answering, booking, quotes, invoices, workflows",
  note: "$74/mo when billed annually",
};

export const priceRows: PriceRow[] = [
  // ---- Human / managed answering services -------------------------------
  {
    name: "Avoca AI",
    group: "human",
    alternativeSlug: "avoca",
    monthly: "$1,000–$3,500/mo",
    annual: "$12,000+/year",
    included: "Managed AI CSR for large home-service firms",
    verdict: "~93% less with Callacy",
    tone: "save",
    caveat: "Quote-only, per-minute billing",
    source: "https://www.avoca.ai/",
    comparisonHref: "/comparison/callacy-vs-avoca",
    shortName: "Avoca",
  },
  {
    name: "Smith.ai Receptionists",
    group: "human",
    monthly: "$292.50/mo",
    annual: "$3,510/year",
    included: "30 calls, human receptionists",
    verdict: "~75% less with Callacy",
    tone: "save",
    caveat: "$9.75–$10.50 per call over plan",
    source: "https://smith.ai/pricing/receptionists",
    comparisonHref: "/alternative/smith-ai",
    shortName: "Smith.ai",
  },
  {
    name: "AnswerForce",
    group: "human",
    alternativeSlug: "answerforce",
    monthly: "$259/mo",
    annual: "$3,108/year",
    included: "200 minutes + 50 chats",
    verdict: "~71% less with Callacy",
    tone: "save",
    caveat: "$99 setup + $1.80/min overage",
    source: "https://www.answerforce.com/services",
    comparisonHref: "/comparison/callacy-vs-answerforce",
  },
  {
    name: "Ruby Receptionists",
    alternativeSlug: "ruby",
    group: "human",
    monthly: "$245/mo",
    annual: "$2,940/year",
    included: "50 calls, human receptionists",
    verdict: "~70% less with Callacy",
    tone: "save",
    caveat: "$4.70/min over plan",
    source: "https://www.ruby.com/plans-and-pricing/",
  },
  {
    name: "Nexa",
    group: "human",
    alternativeSlug: "nexa",
    monthly: "$200–$900/mo",
    annual: "$2,400+/year",
    included: "Per-minute with a monthly minimum",
    verdict: "~63% less with Callacy",
    tone: "save",
    caveat: "Quote-based pricing",
    source: "https://www.nexa.com/plans/",
  },
  {
    name: "AnswerConnect",
    group: "human",
    alternativeSlug: "answerconnect",
    monthly: "$179/mo",
    annual: "$2,148/year",
    included: "100 minutes, 24/7 live agents",
    verdict: "~59% less with Callacy",
    tone: "save",
    caveat: "$1.75–$2.25/min overage",
    source: "https://www.answerconnect.com/view-pricing",
  },

  // ---- AI receptionists --------------------------------------------------
  {
    name: "Numa",
    group: "ai",
    monthly: "$200–$400/mo",
    annual: "$2,400+/year",
    included: "Dealership-specific AI platform",
    verdict: "~63% less with Callacy",
    tone: "save",
    caveat: "Quote-only, auto dealers only",
    source: "https://numa.com/",
  },
  {
    name: "My AI Front Desk",
    group: "ai",
    alternativeSlug: "my-ai-front-desk",
    shortName: "My AI Front Desk",
    monthly: "$99/mo",
    annual: "$1,188/year",
    included: "200 voice minutes",
    verdict: "~25% less with Callacy, and it does more",
    tone: "save",
    source: "https://www.myaifrontdesk.com/pricing",
  },
  {
    name: "Goodcall",
    group: "ai",
    alternativeSlug: "goodcall",
    monthly: "$79/mo",
    annual: "$948/year",
    included: "Unlimited minutes, capped unique callers",
    verdict: "Similar price — Callacy adds quoting, invoicing and job booking",
    tone: "match",
    caveat: "$0.50 per extra unique caller",
    source: "https://www.goodcall.com/pricing",
    comparisonHref: "/blog/callacy-vs-goodcall-ai-receptionist",
    shortName: "Goodcall",
  },
  {
    name: "Phonely",
    group: "ai",
    alternativeSlug: "phonely",
    shortName: "Phonely",
    monthly: "$50/mo",
    annual: "$600/year",
    included: "250 minutes, up to ~50 calls",
    verdict: "Lower entry price — answering only, no front-office workflows",
    tone: "tradeoff",
    source: "https://www.phonely.ai/pricing",
  },
  {
    name: "Rosie AI",
    group: "ai",
    alternativeSlug: "rosie-ai",
    shortName: "Rosie AI",
    monthly: "$49/mo",
    annual: "$588/year",
    included: "250 minutes",
    verdict: "Lower entry price — in-call booking starts at the $149 tier",
    tone: "tradeoff",
    source: "https://heyrosie.com/pricing",
  },
  {
    name: "Synthflow AI",
    group: "ai",
    alternativeSlug: "synthflow-ai",
    shortName: "Synthflow",
    monthly: "$29/mo",
    annual: "$348/year",
    included: "50 minutes",
    verdict: "Cheaper, but it's a builder platform — you configure it yourself",
    tone: "tradeoff",
    caveat: "Developer platform",
    source: "https://synthflow.ai/pricing",
  },
  {
    name: "Dialzara",
    group: "ai",
    alternativeSlug: "dialzara",
    monthly: "$29/mo",
    annual: "$348/year",
    included: "60 minutes",
    verdict: "Cheaper entry — 60 minutes goes fast, then $0.35–$0.48/min",
    tone: "tradeoff",
    source: "https://dialzara.com/pricing",
  },
  {
    name: "Upfirst",
    group: "ai",
    alternativeSlug: "upfirst",
    shortName: "Upfirst",
    monthly: "$24.95/mo",
    annual: "$299/year",
    included: "30 calls",
    verdict: "Cheapest entry — 30 calls, answering and messages only",
    tone: "tradeoff",
    source: "https://upfirst.ai/pricing",
  },
  {
    name: "Grasshopper",
    group: "ai",
    monthly: "$14–$92/mo",
    annual: "$168–$1,104/year",
    included: "Virtual phone numbers and extensions",
    verdict: "Not an AI receptionist — it only routes calls, nobody answers them",
    tone: "tradeoff",
    source: "https://grasshopper.com/pricing",
  },
  {
    name: "CallBird AI",
    group: "ai",
    alternativeSlug: "callbird-ai",
    shortName: "CallBird",
    monthly: "$249/mo",
    annual: "$2,988/year",
    included: "Inbound reception bundled with outbound campaign tools",
    verdict: "~$1,920/year less with Callacy for inbound-only reception",
    tone: "save",
    source: "https://callbird.ai/pricing",
  },
];

export interface ComparisonCard {
  competitor: string;
  tagline: string;
  description: string;
  href: string;
}

/** Only routes that are verified to exist in src/App.tsx. */
export const comparisonCards: ComparisonCard[] = [
  {
    competitor: "Smith.ai",
    tagline: "Human receptionists at $292.50/mo for 30 calls",
    description:
      "Compare Callacy vs Smith.ai on price, per-call overages, call handling, and when managed human intake is worth paying for.",
    href: "/comparison/callacy-vs-smith-ai",
  },
  {
    competitor: "Dialzara",
    tagline: "Tiered, minute-based plans with per-minute overage",
    description:
      "Compare Callacy vs Dialzara on flat-rate vs tiered minute pricing, overage risk, bilingual and spam coverage, and workflow fit.",
    href: "/comparison/callacy-vs-dialzara",
  },
  {
    competitor: "Nexa",
    tagline: "Human call center billed by the minute",
    description:
      "Compare Callacy's complete AI front desk against Nexa's minute-based human call center on pricing, concurrency, setup speed, and coverage.",
    href: "/comparison/callacy-vs-nexa",
  },
  {
    competitor: "Rosie AI",
    tagline: "Booking and transfers gated to a higher tier",
    description:
      "Compare Callacy's all-inclusive front desk against Rosie AI's tiered plans, where appointment booking and call transfers require the Scale plan.",
    href: "/comparison/callacy-vs-rosie-ai",
  },
  {
    competitor: "My AI Front Desk",
    tagline: "200-minute Starter cap, booking gated to Growth",
    description:
      "Compare Callacy's included-by-default front desk against My AI Front Desk's tiered plans, minute caps, and Enterprise-only integrations.",
    href: "/comparison/callacy-vs-my-ai-front-desk",
  },
  {
    competitor: "Synthflow AI",
    tagline: "Build-your-own voice AI development platform",
    description:
      "Compare Callacy's ready-to-use front desk against Synthflow's developer-first platform on setup time, technical skill, and cost at real usage.",
    href: "/comparison/callacy-vs-synthflow-ai",
  },
  {
    competitor: "Avoca AI",
    tagline: "Quote-only AI CSR aimed at $3M+ home-service firms",
    description:
      "Compare Callacy vs Avoca on pricing transparency, per-minute billing, target business size, and fit for small operators.",
    href: "/comparison/callacy-vs-avoca",
  },
  {
    competitor: "CallBird AI",
    tagline: "Tiered call answering with bilingual gated to Enterprise",
    description:
      "Compare Callacy's complete front desk with quoting, invoicing, and workflow automation against CallBird's call-limit tiers and feature gating.",
    href: "/comparison/callacy-vs-callbird-ai",
  },
  {
    competitor: "Goodcall",
    tagline: "Unlimited minutes with unique-customer caps and per-agent pricing",
    description:
      "Compare Callacy's minute-based AI front desk against Goodcall's unique-customer limits, per-location agent fees, overages, and included human QA review.",
    href: "/comparison/callacy-vs-goodcall",
  },
  {
    competitor: "RingCentral AI Receptionist",
    tagline: "100 included minutes with $0.50/min overage",
    description:
      "Compare Callacy's dedicated AI front desk against RingCentral's UCaaS add-on, including minute allowances, overage pricing, languages, CRM integrations, and multi-site routing.",
    href: "/comparison/callacy-vs-ringcentral-ai-receptionist",
  },
  {
    competitor: "Quo",
    tagline: "Per-user phone system with metered Sona AI credits",
    description:
      "Compare Callacy's dedicated AI front desk against Quo's per-user phone system and Sona AI credit tiers, including real usage costs, summaries, transfers, and CRM integrations.",
    href: "/comparison/callacy-vs-quo",
  },
  {
    competitor: "Posh",
    tagline: "Live human receptionists with tiered minute buckets",
    description:
      "Compare Callacy's concurrent AI front desk against Posh's small, consistent live receptionist team, including minute buckets, overage, onboarding, CRM integrations, and outbound calling.",
    href: "/comparison/callacy-vs-posh",
  },
  {
    competitor: "Clara AI Receptionist",
    tagline: "App-first receptionist, $49.99/mo Solo, Teams quote-only",
    description:
      "Compare Callacy's complete front desk that quotes, invoices, and automates follow-up against Clara's app-first answering experience and voice library.",
    href: "/comparison/callacy-vs-clara-ai-receptionist",
  },
  {
    competitor: "Upfirst",
    tagline: "Per-call answering tiers from $24.95/mo, 35+ languages",
    description:
      "Compare Callacy's per-minute front desk with quoting and invoicing against Upfirst's per-call pricing tiers and broad language support.",
    href: "/comparison/callacy-vs-upfirst",
  },
  {
    competitor: "Ruby Receptionists",
    tagline: "Live human answering from ~$250/mo, per-minute overage",
    description:
      "Compare Callacy's instant, concurrent AI front desk with included automation against Ruby's premium per-minute live human answering service.",
    href: "/comparison/callacy-vs-ruby-receptionists",
  },
  {
    competitor: "AnswerForce",
    tagline: "Live dispatch from $259–$349/mo with minute overage",
    description:
      "Compare Callacy's concurrent AI front desk and predictable pricing against AnswerForce's live human dispatch, minute buckets, and native trade-software integrations.",
    href: "/comparison/callacy-vs-answerforce",
  },
  {
    competitor: "JustCall",
    tagline: "Sales phone platform with AI at $0.99/min extra",
    description:
      "Compare Callacy's dedicated AI front desk against JustCall's per-user sales platform, outbound dialers, CRM integrations, and metered AI Voice Agent add-on.",
    href: "/comparison/callacy-vs-justcall",
  },
  {
    competitor: "Allo",
    tagline: "Per-user business phone system with AI receptionist",
    description:
      "Compare Callacy's dedicated minute-based AI front desk against Allo's per-user phone system, bundled calling, SMS, apps, and AI receptionist.",
    href: "/comparison/callacy-vs-allo",
  },
  {
    competitor: "Phonely",
    tagline: "Starter capped at 50 calls, ~3x jump to Professional",
    description:
      "Compare Callacy's gradually scaling per-minute front desk with quoting and invoicing against Phonely's steep per-call tier jumps.",
    href: "/comparison/callacy-vs-phonely",
  },
  {
    competitor: "Numa",
    tagline: "Dealership-specific voice and messaging, quote-only pricing",
    description:
      "Compare Callacy's general-purpose front desk with published pricing against Numa's automotive dealership voice and messaging platform.",
    href: "/comparison/callacy-vs-numa",
  },
  {
    competitor: "Welco",
    tagline: "Just 60 minutes on the $39/mo Starter tier",
    description:
      "Compare Callacy's 500-minute Starter tier with quoting and invoicing against Welco's tight 60-minute entry plan and overage exposure.",
    href: "/comparison/callacy-vs-welco",
  },
  {
    competitor: "Grasshopper",
    tagline: "Virtual number and voicemail, doesn't answer calls",
    description:
      "Compare Callacy's AI front desk that actually answers and converses against Grasshopper's call forwarding and voicemail system.",
    href: "/comparison/callacy-vs-grasshopper",
  },
  {
    competitor: "Abby Connect",
    tagline: "Dedicated 5–7 receptionist team, mid-to-high hundreds/mo for ~100 min",
    description:
      "Compare Callacy's instant, concurrent AI front desk with included quoting and invoicing against Abby Connect's premium dedicated-team live receptionist service.",
    href: "/comparison/callacy-vs-abby-connect",
  },
  {
    competitor: "Answering Legal",
    tagline: "Legal-only human intake, per-minute billing at $1.50–$3/min",
    description:
      "Compare Callacy's instant, concurrent AI front desk with included quoting and invoicing against Answering Legal's legal-specialist live receptionists and per-minute billing.",
    href: "/comparison/callacy-vs-answering-legal",
  },
  {
    competitor: "Lex Reception",
    tagline: "Boutique legal reception, per-minute billing at $2–$3/min",
    description:
      "Compare Callacy's instant, concurrent AI front desk with included quoting and invoicing against Lex Reception's boutique live receptionists and per-minute billing.",
    href: "/comparison/callacy-vs-lex-reception",
  },
];

export const hiringColumns = [
  {
    title: "In-House Receptionist",
    price: "$45,000 – $60,000",
    period: "/year",
    tone: "bad" as const,
    blurb: "Salary, payroll taxes, and benefits for one person on one shift.",
    points: [
      "Salary plus taxes and benefits",
      "Training, turnover, and sick days",
      "Covers business hours only",
      "Calls missed at lunch and peak times",
    ],
  },
  {
    title: "Human Answering Services",
    price: "$2,100 – $3,500",
    period: "/year",
    tone: "warn" as const,
    blurb: "Ruby, Smith.ai, AnswerForce, AnswerConnect, Nexa.",
    points: [
      "Per-minute and per-call overages",
      "Setup fees on some plans",
      "Reads a script, then takes a message",
      "No quoting, invoicing, or workflows",
    ],
  },
  {
    title: "Callacy",
    price: "$890",
    period: "/year",
    tone: "good" as const,
    blurb: "$74/mo billed annually on the Starter plan.",
    points: [
      "Flat, predictable pricing",
      "Answers 24/7, including weekends",
      "Books jobs, sends quotes and invoices",
      "Runs your front-office workflows",
    ],
  },
];

export const whyCallacy = [
  {
    title: "Predictable Pricing",
    body: "A flat monthly plan with a published overage rate. No per-call surprises, no quote-only sales process.",
  },
  {
    title: "A Front Office, Not a Voicemail",
    body: "Most tools answer and take a message. Callacy books the job, sends the quote, raises the invoice, and follows up.",
  },
  {
    title: "Live in 15 Minutes",
    body: "Forward your existing number, add your services and hours, connect your calendar. No integration project.",
  },
  {
    title: "24/7 Lead Capture",
    body: "Nights, weekends, and holidays. Every caller is answered, qualified, and logged with a full transcript.",
  },
];
