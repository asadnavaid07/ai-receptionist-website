// Area-code directory data. `getAreaCode(code)` returns a fully-populated
// record for any code in BASE, merging in rich DETAILS where available and
// generating sensible fallbacks (region, timezone, coverage, surrounding,
// FAQs) otherwise.

export interface CoverageRow {
  city: string;
  county: string;
  zips: string;
  businesses: string;
}

export interface AreaCodeData {
  code: string;
  city: string;
  stateName: string;
  stateAbbr: string;
  region: string;
  timeZone: string;
  majorCities: string;
  overlayCode: string;
  numberPool: string;
  available: string;
  established: string;
  about: string[];
  coverage: CoverageRow[];
  surrounding: { code: string; region: string }[];
  faqs: { q: string; a: string }[];
  // Optional per-code overrides for custom landing copy.
  seoTitle?: string;
  seoDescription?: string;
  canonicalSlug?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  trialCtaLabel?: string;
  finalCtaLabel?: string;
  spamStats?: { reports: string; flaggedPrefixes: string; trend: string };
  answerRates?: { label: string; pct: number }[];
  whyIntro?: string;
  whyAnswerRates?: { label: string; pct: number }[];
}

// state abbr -> timezone label
const TZ: Record<string, string> = {
  NY: "Eastern Standard Time (ET)", NJ: "Eastern Standard Time (ET)", MA: "Eastern Standard Time (ET)",
  PA: "Eastern Standard Time (ET)", FL: "Eastern Standard Time (ET)", GA: "Eastern Standard Time (ET)",
  NC: "Eastern Standard Time (ET)", MD: "Eastern Standard Time (ET)", OH: "Eastern Standard Time (ET)",
  MI: "Eastern Standard Time (ET)", DC: "Eastern Standard Time (ET)", KY: "Eastern Standard Time (ET)",
  IL: "Central Standard Time (CT)", TX: "Central Standard Time (CT)", MN: "Central Standard Time (CT)",
  LA: "Central Standard Time (CT)", TN: "Central Standard Time (CT)", MO: "Central Standard Time (CT)",
  WI: "Central Standard Time (CT)",
  CO: "Mountain Standard Time (MT)", AZ: "Mountain Standard Time (MT)",
  CA: "Pacific Standard Time (PT)", WA: "Pacific Standard Time (PT)", OR: "Pacific Standard Time (PT)",
  NV: "Pacific Standard Time (PT)",
  HI: "Hawaii Standard Time (HT)",
  CT: "Eastern Standard Time (ET)", KS: "Central Standard Time (CT)",
  PR: "Atlantic Standard Time (AST)",
};

const STATE_NAMES: Record<string, string> = {
  NY: "New York", MA: "Massachusetts", IL: "Illinois", CA: "California", FL: "Florida",
  GA: "Georgia", TX: "Texas", PA: "Pennsylvania", WA: "Washington", NV: "Nevada",
  TN: "Tennessee", LA: "Louisiana", CO: "Colorado", AZ: "Arizona", OR: "Oregon",
  MI: "Michigan", HI: "Hawaii", MN: "Minnesota", NC: "North Carolina", MD: "Maryland",
  MO: "Missouri", KY: "Kentucky", OH: "Ohio", WI: "Wisconsin", DC: "Washington, DC",
  CT: "Connecticut", PR: "Puerto Rico", KS: "Kansas",
};

// code -> [primary city, state abbr, available label]
const BASE: Record<string, [string, string, string]> = {
  "617": ["Boston", "MA", "1,200 numbers available"],
  "857": ["Boston", "MA", "1,500 numbers available"],
  "212": ["New York", "NY", "Fewer than 500 numbers available"],
  "312": ["Chicago", "IL", "900 numbers available"],
  "415": ["San Francisco", "CA", "1,100 numbers available"],
  "213": ["Los Angeles", "CA", "700 numbers available"],
  "305": ["Miami", "FL", "900 numbers available"],
  "404": ["Atlanta", "GA", "600 numbers available"],
  "202": ["Washington", "DC", "500 numbers available"],
  "214": ["Dallas", "TX", "800 numbers available"],
  "713": ["Houston", "TX", "700 numbers available"],
  "215": ["Philadelphia", "PA", "700 numbers available"],
  "206": ["Seattle", "WA", "1,000 numbers available"],
  "702": ["Las Vegas", "NV", "800 numbers available"],
  "310": ["Los Angeles", "CA", "600 numbers available"],
  "718": ["New York", "NY", "1,300 numbers available"],
  "408": ["San Jose", "CA", "700 numbers available"],
  "615": ["Nashville", "TN", "900 numbers available"],
  "504": ["New Orleans", "LA", "500 numbers available"],
  "303": ["Denver", "CO", "900 numbers available"],
  "602": ["Phoenix", "AZ", "1,000 numbers available"],
  "503": ["Portland", "OR", "700 numbers available"],
  "313": ["Detroit", "MI", "600 numbers available"],
  "808": ["Honolulu", "HI", "Fewer than 500 numbers available"],
  "619": ["San Diego", "CA", "800 numbers available"],
  "612": ["Minneapolis", "MN", "1,420 numbers available"],
  "919": ["Raleigh", "NC", "600 numbers available"],
  "410": ["Baltimore", "MD", "700 numbers available"],
  "314": ["St. Louis", "MO", "600 numbers available"],
  "412": ["Pittsburgh", "PA", "700 numbers available"],
  "901": ["Memphis", "TN", "500 numbers available"],
  "813": ["Tampa", "FL", "800 numbers available"],
  "502": ["Louisville", "KY", "600 numbers available"],
  "216": ["Cleveland", "OH", "500 numbers available"],
  "414": ["Milwaukee", "WI", "600 numbers available"],
  "816": ["Kansas City", "MO", "700 numbers available"],
  "651": ["St. Paul", "MN", "900 numbers available"],
  "763": ["Brooklyn Park", "MN", "700 numbers available"],
  "952": ["Bloomington", "MN", "800 numbers available"],
  "320": ["St. Cloud", "MN", "500 numbers available"],
  "507": ["Rochester", "MN", "600 numbers available"],
  "315": ["Syracuse", "NY", "1,300+ numbers available"],
  "203": ["New Haven", "CT", "700 numbers available"],
  "939": ["San Juan", "PR", "500 numbers available"],
  "785": ["Topeka", "KS", "600 numbers available"],
  "218": ["Duluth", "MN", "500 numbers available"],
};

// Rich overrides for flagship codes.
const DETAILS: Record<string, Partial<AreaCodeData>> = {
  "315": {
    region: "Syracuse & Central New York",
    majorCities: "Syracuse, Utica, Rome",
    overlayCode: "Area Code 680",
    numberPool: "1,300+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 315 Business Number | AI Answering for Syracuse, NY",
    seoDescription:
      "Get a local 315 Syracuse business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across Central New York. Start free.",
    canonicalSlug: "area-code-315-syracuse-ny",
    heroTitle: "Get a Syracuse, NY 315 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Claim a Syracuse-area 315 number in minutes, plug in an AI receptionist, and stop losing customers to voicemail. It answers every call, books appointments, qualifies leads, and routes the important ones straight to you, day or night.",
    trialCtaLabel: "Start 30-Day Free Trial →",
    finalCtaLabel: "Book a 30-min call →",
    about: [
      "315 is the area code covering Syracuse and the Central New York region, issued in 1947 as one of the original 86 area codes in the entire country. That makes it older than most people realize, and it's still the number most locals expect to see when a Syracuse business calls.",
      "For decades, 315 covered a huge chunk of upstate New York on its own, before later splits handed off pieces of the territory to neighboring codes. What's left today is still Central New York's identity: Syracuse's universities and hospitals, Utica and Rome's manufacturing base, and the farm towns in between. When a number carries the 680 overlay instead of 315, locals can usually tell the difference, even if they can't say exactly why.",
    ],
    coverage: [
      { city: "Syracuse", county: "Onondaga", zips: "13201 – 13290", businesses: "~28,000" },
      { city: "Utica", county: "Oneida", zips: "13501 – 13502", businesses: "~9,200" },
      { city: "Rome", county: "Oneida", zips: "13440", businesses: "~3,600" },
      { city: "Watertown", county: "Jefferson", zips: "13601", businesses: "~4,100" },
      { city: "Oswego", county: "Oswego", zips: "13126", businesses: "~2,300" },
      { city: "Auburn", county: "Cayuga", zips: "13021", businesses: "~2,900" },
    ],
    spamStats: {
      reports: "940 total",
      flaggedPrefixes: "315-214, 315-479",
      trend: "Top 25% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 315 Business Line", pct: 84 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 51 },
      { label: "Out-of-State / Unverified Number", pct: 17 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 6 },
    ],
    whyIntro:
      "Over 1,200 Central New York businesses already run their calls through a local 315 number, with the same built-in trust as a number that's been around for years, but with a lot more inventory left to claim.",
    whyAnswerRates: [
      { label: "Local 315 Number", pct: 86 },
      { label: "Toll-Free 315-Area Number", pct: 24 },
      { label: "Out-of-State Number", pct: 15 },
      { label: "Unknown / VoIP", pct: 6 },
    ],
    surrounding: [
      { code: "203", region: "New Haven, CT" },
      { code: "939", region: "San Juan, PR" },
      { code: "785", region: "Topeka, KS" },
      { code: "218", region: "Duluth, MN" },
      { code: "315", region: "Syracuse, NY" },
    ],
    faqs: [
      { q: "Who uses area code 315?", a: "Businesses and residents across Syracuse and Central New York, including Utica, Rome, Watertown, Oswego, and Auburn. It's the number locals expect from a company that's actually based in the region." },
      { q: "Is a 315 number associated with spam?", a: "No. 315 itself carries a low spam risk. Most flagged calls come from unverified VoIP or out-of-state trunks spoofing a local caller ID, not from genuine 315 business lines." },
      { q: "Is 315 a toll-free number?", a: "No, 315 is a standard local area code for Central New York, not a toll-free prefix like 800 or 888. Calls to a 315 number are billed like any regular local or long-distance call." },
      { q: "How do I set up a 315 number with AI calling?", a: "Pick an available 315 number, connect it to your AI receptionist, and train it on your business details, hours, and services. It's live and answering calls within minutes, no hardware required." },
      { q: "Can I get a 315 number if my business isn't in Syracuse?", a: "Yes. A virtual 315 number lets any business operate anywhere while still showing a local Syracuse presence to callers, no office or local address needed." },
      { q: "What is the difference between 315 and 680?", a: "315 is the original code, issued in 1947. 680 is a newer overlay added in 2017 that covers the exact same territory. Both work identically, but 315 carries more local history." },
      { q: "What area code is 315 from?", a: "315 is from Syracuse and Central New York, one of the original area codes issued in 1947, alongside a handful of other founding U.S. codes." },
      { q: "Do I need to dial the area code for local calls within 315?", a: "Yes. Because 315 shares its territory with the 680 overlay, all calls require 10-digit dialing, including calls between two local 315 numbers." },
    ],
  },
  "612": {
    region: "Minneapolis, MN & Inner Metro",
    majorCities: "Minneapolis, Edina, Richfield",
    overlayCode: "Area Code 763 / 952",
    numberPool: "1,420+ numbers ready",
    established: "1947",
    about: [
      "The 612 area code is primarily located in Minnesota and covers the city of Minneapolis and its immediate surrounding suburbs, including Edina, Richfield, St. Anthony, and Golden Valley. It is the core telephone code representing Hennepin County in the Twin Cities metro area.",
      "Originally, 612 covered most of the Twin Cities region before overlays carved out new codes for the wider metro. Today, 612 is the recognizable Minneapolis identifier, used by long-established institutions across finance, healthcare, and higher education. The code remains tightly bound to Minneapolis's civic identity, the kind of number locals recognize instantly.",
    ],
    coverage: [
      { city: "Minneapolis", county: "Hennepin", zips: "55401 – 55488", businesses: "~88,000" },
      { city: "Edina", county: "Hennepin", zips: "55424 / 55439", businesses: "~14,200" },
      { city: "Richfield", county: "Hennepin", zips: "55423", businesses: "~6,400" },
      { city: "Golden Valley", county: "Hennepin", zips: "55416 / 55427", businesses: "~5,800" },
      { city: "St. Anthony", county: "Hennepin", zips: "55418 / 55421", businesses: "~1,900" },
    ],
  },
  "617": {
    region: "Boston, MA & Inner Metro",
    majorCities: "Boston, Cambridge, Brookline",
    overlayCode: "Area Code 857",
    numberPool: "1,200+ numbers ready",
    established: "1947",
    about: [
      "Area code 617 is a North American telephone area code assigned to Boston and its inner metro communities, including Cambridge and Brookline. It was one of the original NANP codes introduced in 1947, making it among the oldest area codes in the country.",
      "For decades, 617 covered all of eastern Massachusetts before splits and overlays carved out new codes for the wider metro. Today, 617 is the recognizable Boston identifier, used by long-established institutions across finance, healthcare, and higher education. The code remains tightly bound to Boston's civic identity, the kind of number locals recognize instantly.",
    ],
    coverage: [
      { city: "Boston", county: "Suffolk", zips: "02108 – 02137", businesses: "~92,000" },
      { city: "Cambridge", county: "Middlesex", zips: "02138 – 02142", businesses: "~18,500" },
      { city: "Brookline", county: "Norfolk", zips: "02445 / 02446", businesses: "~7,800" },
      { city: "Somerville", county: "Middlesex", zips: "02143 – 02145", businesses: "~6,900" },
      { city: "Chelsea", county: "Suffolk", zips: "02150", businesses: "~2,400" },
    ],
  },
};

function genericAbout(d: { city: string; stateName: string; code: string }): string[] {
  return [
    `The ${d.code} area code serves ${d.city} and its surrounding communities in ${d.stateName}. It is one of the recognizable local codes for the region, and a ${d.code} number signals to callers that your business is genuinely local.`,
    `Local customers answer and trust calls from a familiar area code far more often than out-of-state or toll-free numbers. A ${d.code} line from Callacy gives your business that local presence while AI answers every call, captures leads, and books appointments around the clock.`,
  ];
}

function genericFaqs(d: { city: string; stateName: string; code: string; tz: string }): { q: string; a: string }[] {
  return [
    { q: `Where is the ${d.code} area code located geographically?`, a: `The ${d.code} area code is primarily located in ${d.stateName} and covers ${d.city} and its immediate surrounding communities.` },
    { q: `What time zone is the ${d.code} area code in?`, a: `The ${d.code} area code operates on ${d.tz}.` },
    { q: `Can I get a specific, memorable ${d.code} vanity number?`, a: `Yes. You can search available ${d.code} numbers and pick a memorable, easy-to-recall sequence for your business in minutes.` },
    { q: `Do I need a physical office in ${d.city} to use a ${d.code} number?`, a: `No. Any business can claim a ${d.code} number with Callacy and establish a verified local presence — no physical office required.` },
    { q: `Can I have multiple ${d.code} numbers for different marketing campaigns?`, a: `Yes. You can provision multiple ${d.code} numbers and route each to the right AI flow for clean campaign tracking.` },
    { q: `How does the Callacy AI receptionist sound to callers?`, a: `Natural and human. Most callers cannot tell they are speaking with AI, and every call can hand off to a real person the moment it needs human judgment.` },
    { q: `Can the AI receptionist schedule appointments on my calendar?`, a: `Yes. Callacy books, reschedules, and confirms appointments directly on your calendar during the call.` },
  ];
}

export function getAreaCode(code: string): AreaCodeData | null {
  const base = BASE[code];
  if (!base) return null;
  const [city, stateAbbr, available] = base;
  const stateName = STATE_NAMES[stateAbbr] ?? stateAbbr;
  const tz = TZ[stateAbbr] ?? "Eastern Standard Time (ET)";
  const detail = DETAILS[code] ?? {};

  const surrounding =
    detail.surrounding ??
    Object.entries(BASE)
      .filter(([c, [, st]]) => c !== code && st === stateAbbr)
      .slice(0, 5)
      .map(([c, [cy]]) => ({ code: c, region: `${cy}, ${stateAbbr}` }));

  return {
    code,
    city,
    stateName,
    stateAbbr,
    available,
    region: detail.region ?? `${city}, ${stateAbbr} & Metro`,
    timeZone: detail.timeZone ?? tz,
    majorCities: detail.majorCities ?? city,
    overlayCode: detail.overlayCode ?? "Single area code region",
    numberPool: detail.numberPool ?? available.replace(/ available$/, " ready"),
    established: detail.established ?? "—",
    about: detail.about ?? genericAbout({ city, stateName, code }),
    coverage:
      detail.coverage ?? [
        { city, county: "—", zips: "—", businesses: "—" },
      ],
    surrounding,
    faqs: detail.faqs ?? genericFaqs({ city, stateName, code, tz }),
    seoTitle: detail.seoTitle,
    seoDescription: detail.seoDescription,
    canonicalSlug: detail.canonicalSlug,
    heroTitle: detail.heroTitle,
    heroSubtitle: detail.heroSubtitle,
    trialCtaLabel: detail.trialCtaLabel,
    finalCtaLabel: detail.finalCtaLabel,
    spamStats: detail.spamStats,
    answerRates: detail.answerRates,
    whyIntro: detail.whyIntro,
    whyAnswerRates: detail.whyAnswerRates,
  };
}

export const ALL_AREA_CODES = Object.keys(BASE);
