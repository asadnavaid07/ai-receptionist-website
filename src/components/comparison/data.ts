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
    monthly: "$1,000–$3,500/mo",
    annual: "$12,000+/year",
    included: "Managed AI CSR for large home-service firms",
    verdict: "~93% less with Callacy",
    tone: "save",
    caveat: "Quote-only, per-minute billing",
    source: "https://www.avoca.ai/",
    comparisonHref: "/blog/callacy-vs-avoca",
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
    comparisonHref: "/blog/callacy-vs-smith-ai",
    shortName: "Smith.ai",
  },
  {
    name: "AnswerForce",
    group: "human",
    monthly: "$259/mo",
    annual: "$3,108/year",
    included: "200 minutes + 50 chats",
    verdict: "~71% less with Callacy",
    tone: "save",
    caveat: "$99 setup + $1.80/min overage",
    source: "https://www.answerforce.com/services",
  },
  {
    name: "Ruby Receptionists",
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
    monthly: "$99/mo",
    annual: "$1,188/year",
    included: "200 voice minutes",
    verdict: "~25% less with Callacy, and it does more",
    tone: "save",
    source: "https://www.myaifrontdesk.com/pricing",
  },
  {
    name: "Smith.ai AI Receptionist",
    group: "ai",
    monthly: "$95/mo",
    annual: "$1,140/year",
    included: "~60 calls included",
    verdict: "~22% less with Callacy",
    tone: "save",
    caveat: "$2.40 per call over tier",
    source: "https://smith.ai/pricing/ai-receptionist",
    comparisonHref: "/blog/callacy-vs-smith-ai",
    shortName: "Smith.ai AI",
  },
  {
    name: "Goodcall",
    group: "ai",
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
    competitor: "Goodcall",
    tagline: "Simple AI answering with unique-caller caps",
    description:
      "Compare Callacy vs Goodcall on pricing model, skills setup, integrations, and which one actually completes work after the call.",
    href: "/blog/callacy-vs-goodcall-ai-receptionist",
  },
  {
    competitor: "Avoca AI",
    tagline: "Quote-only AI CSR aimed at $3M+ home-service firms",
    description:
      "Compare Callacy vs Avoca on pricing transparency, per-minute billing, target business size, and fit for small operators.",
    href: "/blog/callacy-vs-avoca",
  },
  {
    competitor: "Traditional Receptionist",
    tagline: "$45,000+/year fully loaded, 9-to-5 only",
    description:
      "Compare Callacy vs hiring a front-desk receptionist across cost, coverage, turnover, and what happens to calls after hours.",
    href: "/blog/callacy-vs-traditional-receptionist-front-office-comparison",
  },
  {
    competitor: "Traditional IVR",
    tagline: "Press 1, press 2, hang up",
    description:
      "Compare an AI voice agent against a traditional IVR phone tree on caller experience, abandonment, and booked outcomes.",
    href: "/blog/ai-voice-agent-vs-traditional-ivr-small-business",
  },
  {
    competitor: "Smith.ai vs Goodcall",
    tagline: "Head-to-head: managed humans vs simple AI",
    description:
      "Our editorial breakdown of Smith.ai against Goodcall — pricing models, buyer fit, and which to pick for your call mix.",
    href: "/comaprison/smithai-vs-goodcall",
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
