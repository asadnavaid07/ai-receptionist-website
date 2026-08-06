/**
 * Retrieval engine for the on-site assistant.
 *
 * Pure, synchronous, and offline: a question is normalised, expanded through a
 * synonym table, then scored against every knowledge-base entry. No network
 * call and no API key is involved anywhere in this path.
 */

import {
  KB_BY_ID,
  KNOWLEDGE_BASE,
  REGION_PRICING_ENTRY,
  STARTER_SUGGESTIONS,
  type KbEntry,
  type Region,
} from "./chatbot-knowledge";

export interface BotReply {
  answer: string;
  links?: { label: string; href: string }[];
  /** Entry ids to offer as quick-reply chips. */
  suggestions: string[];
  /** True when nothing matched well enough and we fell back. */
  isFallback: boolean;
}

const STOPWORDS = new Set([
  "a", "about", "am", "an", "and", "any", "are", "as", "at", "be", "been",
  "but", "by", "can", "could", "did", "do", "does", "for", "from", "get",
  "give", "had", "has", "have", "he", "her", "hi", "him", "his", "how", "i",
  "if", "in", "into", "is", "it", "its", "just", "me", "my", "of", "on", "or",
  "our", "out", "please", "she", "should", "so", "some", "tell", "than",
  "that", "the", "their", "them", "then", "there", "these", "they", "this",
  "to", "too", "us", "was", "we", "were", "what", "when", "where", "which",
  "who", "why", "will", "with", "would", "you", "your",
]);

/**
 * Query-side expansions. Each key maps to terms that appear in entry keywords,
 * so a caller's phrasing reaches the right entry without duplicating every
 * wording in the knowledge base.
 */
const SYNONYMS: Record<string, string[]> = {
  cheap: ["price", "pricing", "cost"],
  charge: ["price", "cost", "billing"],
  charges: ["price", "cost", "billing"],
  quotation: ["quote"],
  bot: ["agent"],
  assistant: ["agent"],
  receptionists: ["receptionist"],
  secretary: ["receptionist"],
  phone: ["calls", "call"],
  telephone: ["calls", "call"],
  calling: ["calls", "call"],
  called: ["calls", "call"],
  appointments: ["appointment", "booking"],
  bookings: ["booking"],
  booked: ["booking"],
  scheduling: ["booking", "schedule"],
  clinic: ["healthcare", "medical"],
  clinics: ["healthcare", "medical"],
  doctors: ["doctor", "healthcare"],
  dentists: ["dentist", "dental"],
  vets: ["vet", "veterinary"],
  lawyers: ["lawyer", "legal"],
  plumbers: ["plumber", "plumbing"],
  electricians: ["electrician"],
  tradies: ["trades", "tradie"],
  restaurants: ["restaurant", "hospitality"],
  salons: ["salon"],
  shopify: ["ecommerce"],
  languages: ["language", "multilingual"],
  integrate: ["integration", "integrations"],
  integrates: ["integration", "integrations"],
  connects: ["integration", "connect"],
  setup: ["setup", "get started"],
  install: ["setup", "get started"],
  start: ["get started"],
  begin: ["get started"],
  signup: ["get started", "free trial"],
  register: ["get started", "free trial"],
  trial: ["free trial", "free"],
  free: ["free trial"],
  human: ["human", "contact"],
  person: ["human", "contact"],
  someone: ["human", "contact"],
  reliable: ["security", "compliance"],
  gdpr: ["gdpr", "compliance", "privacy"],
  hipaa: ["compliance", "security"],
  compliant: ["compliance"],
  data: ["security", "privacy"],
  api: ["api", "developer"],
  docs: ["documentation", "api"],
  developers: ["developer", "api"],
  agency: ["agency", "white label"],
  agencies: ["agency", "white label"],
  resell: ["reseller", "white label"],
  brand: ["white label"],
  competitors: ["competitor", "comparison"],
  alternatives: ["alternative", "comparison"],
  better: ["comparison"],
  minutes: ["minutes", "usage"],
  overage: ["overage", "minutes"],
  refunds: ["refund", "cancel"],
  cancelling: ["cancel"],
  canceling: ["cancel"],
  volume: ["concurrency", "concurrent"],
  simultaneously: ["concurrent", "simultaneous"],
  languages_supported: ["multilingual"],
  voicemails: ["voicemail", "missed call"],
  night: ["after hours"],
  weekend: ["after hours"],
  weekends: ["after hours"],
  emergency: ["after hours", "dispatch"],
};

const GREETINGS = [
  "hi", "hey", "hello", "yo", "howdy", "hiya", "sup", "good morning",
  "good afternoon", "good evening", "gday", "g day",
];

const THANKS = ["thanks", "thank you", "ty", "cheers", "appreciate it", "thx"];

const FAREWELLS = ["bye", "goodbye", "see ya", "later", "cya", "thats all", "that's all"];

const HUMAN_REQUESTS = [
  "talk to a human", "speak to a human", "real person", "talk to someone",
  "speak to someone", "human agent", "customer service", "live agent",
  "talk to sales", "speak to sales", "contact sales",
];

const GREETING_REPLY =
  "Hey — I'm the Callacy assistant. I can answer questions about how the AI phone agents work, pricing, features, industries, and setup.\n\nWhat would you like to know?";

const THANKS_REPLY =
  "Anytime. Anything else you want to dig into?";

const FAREWELL_REPLY =
  "Thanks for stopping by. If you want to hear an agent in action, the live demo on the homepage takes a real call — and your first month is free.";

const FALLBACK_REPLY =
  "I don't have a confident answer for that one. Here's what I can help with — or [message the team](/contact-us) and a human will pick it up.";

function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenise(text: string): string[] {
  return normalise(text)
    .split(" ")
    .filter((word) => word.length > 1 && !STOPWORDS.has(word));
}

function expand(tokens: string[]): Set<string> {
  const expanded = new Set<string>();
  for (const token of tokens) {
    expanded.add(token);
    // Crude singularisation so "quotes" reaches the "quote" keyword.
    if (token.length > 3 && token.endsWith("s")) expanded.add(token.slice(0, -1));
    for (const synonym of SYNONYMS[token] ?? []) {
      for (const part of synonym.split(" ")) expanded.add(part);
      expanded.add(synonym);
    }
  }
  return expanded;
}

function matchesAny(normalised: string, phrases: string[]): boolean {
  return phrases.some(
    (phrase) =>
      normalised === phrase ||
      normalised.startsWith(`${phrase} `) ||
      normalised.endsWith(` ${phrase}`) ||
      normalised.includes(` ${phrase} `),
  );
}

function scoreEntry(entry: KbEntry, raw: string, tokens: Set<string>): number {
  let score = 0;

  for (const keyword of entry.keywords) {
    // The whole question is the keyword ("how much", "pricing") — unambiguous.
    if (raw === keyword) {
      score += 6;
      continue;
    }

    const isPhrase = keyword.includes(" ");

    if (isPhrase) {
      const parts = keyword.split(" ").filter((p) => !STOPWORDS.has(p));

      // Phrases like "how does it work" or "does it work for" carry a single
      // meaningful word. Scoring them as full phrases lets any generic
      // question outrank a specific one, so they're worth a single keyword.
      if (parts.length <= 1) {
        if (parts[0] && (tokens.has(parts[0]) || raw.includes(keyword))) {
          score += 1.25;
        }
        continue;
      }

      // A real multi-word phrase hit is the strongest signal available.
      if (raw.includes(keyword)) {
        score += 8;
        continue;
      }
      const hits = parts.filter((part) => tokens.has(part)).length;
      if (hits === parts.length) score += 4;
      else if (hits) score += hits * 0.75;
      continue;
    }

    if (tokens.has(keyword)) {
      score += 3;
      continue;
    }
    // Prefix match catches plurals and verb forms the synonym table misses.
    for (const token of tokens) {
      if (token.length > 4 && keyword.length > 4) {
        if (token.startsWith(keyword) || keyword.startsWith(token)) {
          score += 1.5;
          break;
        }
      }
    }
  }

  // Long keyword lists shouldn't win on breadth alone, but the penalty is
  // capped so thoroughly-keyworded entries (industries) stay competitive.
  return score / Math.sqrt(Math.min(entry.keywords.length, 12));
}

/** "pricing" is a virtual id that resolves to the visitor's region. */
export function resolveEntryId(id: string, region: Region): string {
  if (id === "pricing") return REGION_PRICING_ENTRY[region];
  return id;
}

export function getEntry(id: string, region: Region): KbEntry | undefined {
  return KB_BY_ID[resolveEntryId(id, region)];
}

export function starterSuggestions(region: Region): string[] {
  return STARTER_SUGGESTIONS.map((id) => resolveEntryId(id, region));
}

function toReply(entry: KbEntry, region: Region): BotReply {
  const followUps = (entry.followUps ?? [])
    .map((id) => resolveEntryId(id, region))
    .filter((id) => id !== entry.id && KB_BY_ID[id]);

  return {
    answer: entry.answer,
    links: entry.links,
    suggestions: followUps.slice(0, 3),
    isFallback: false,
  };
}

/** The lowest normalised score we'll treat as a real match. */
const MATCH_THRESHOLD = 0.55;

const REGION_MENTIONS: [Region, string[]][] = [
  ["au", ["australia", "australian", "aud", "aussie", "sydney", "melbourne", "brisbane", "perth"]],
  ["uk", ["uk", "united kingdom", "britain", "british", "england", "gbp", "pound", "pounds", "london"]],
  ["nz", ["new zealand", "nz", "nzd", "kiwi", "auckland"]],
  ["ca", ["canada", "canadian", "cad", "toronto", "vancouver"]],
  ["us", ["usa", "us", "united states", "america", "american", "usd"]],
];

/** Region explicitly named in the question, if any. */
function mentionedRegion(normalised: string): Region | null {
  for (const [region, terms] of REGION_MENTIONS) {
    if (matchesAny(normalised, terms)) return region;
  }
  return null;
}

export function answerQuestion(question: string, region: Region): BotReply {
  const raw = normalise(question);

  if (!raw) {
    return {
      answer: GREETING_REPLY,
      suggestions: starterSuggestions(region).slice(0, 3),
      isFallback: false,
    };
  }

  if (matchesAny(raw, HUMAN_REQUESTS)) {
    return toReply(KB_BY_ID["contact"], region);
  }
  if (raw.split(" ").length <= 3 && matchesAny(raw, GREETINGS)) {
    return {
      answer: GREETING_REPLY,
      suggestions: starterSuggestions(region).slice(0, 3),
      isFallback: false,
    };
  }
  if (raw.split(" ").length <= 4 && matchesAny(raw, THANKS)) {
    return {
      answer: THANKS_REPLY,
      suggestions: starterSuggestions(region).slice(0, 3),
      isFallback: false,
    };
  }
  if (raw.split(" ").length <= 4 && matchesAny(raw, FAREWELLS)) {
    return {
      answer: FAREWELL_REPLY,
      links: [
        { label: "Start free", href: "https://app.callacy.com" },
        { label: "Contact us", href: "/contact-us" },
      ],
      suggestions: [],
      isFallback: false,
    };
  }

  const tokens = expand(tokenise(question));
  const ranked = KNOWLEDGE_BASE.map((entry) => ({
    entry,
    score: scoreEntry(entry, raw, tokens),
  }))
    .sort((a, b) => b.score - a.score)
    .filter((result) => result.score > 0);

  const best = ranked[0];

  if (!best || best.score < MATCH_THRESHOLD) {
    const nearMisses = ranked.slice(0, 3).map((result) => result.entry.id);
    return {
      answer: FALLBACK_REPLY,
      suggestions: nearMisses.length
        ? nearMisses
        : starterSuggestions(region).slice(0, 3),
      isFallback: true,
    };
  }

  // Pricing answers in the currency the visitor asked about, falling back to
  // the currency of the site they're browsing.
  if (best.entry.id.startsWith("pricing-")) {
    const target = mentionedRegion(raw) ?? region;
    const regional = KB_BY_ID[REGION_PRICING_ENTRY[target]];
    if (regional) return toReply(regional, region);
  }

  const reply = toReply(best.entry, region);

  // Pad thin follow-up lists with the next-best matches so there's always
  // somewhere to go next.
  if (reply.suggestions.length < 3) {
    for (const result of ranked.slice(1)) {
      if (reply.suggestions.length >= 3) break;
      if (result.entry.id === best.entry.id) continue;
      if (!reply.suggestions.includes(result.entry.id)) {
        reply.suggestions.push(result.entry.id);
      }
    }
  }

  return reply;
}

export function regionFromPath(pathname: string): Region {
  if (pathname === "/au" || pathname.startsWith("/au/")) return "au";
  if (pathname === "/uk" || pathname.startsWith("/uk/")) return "uk";
  if (pathname === "/nz" || pathname.startsWith("/nz/")) return "nz";
  if (pathname === "/ca" || pathname.startsWith("/ca/")) return "ca";
  return "us";
}
