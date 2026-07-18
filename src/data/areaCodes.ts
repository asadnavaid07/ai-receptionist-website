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
  coverageNote?: string;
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
  spamIntro?: string;
  spamFix?: string;
  answerRates?: { label: string; pct: number }[];
  whyIntro?: string;
  whyAnswerRates?: { label: string; pct: number }[];
  sampleNumbers?: string[];
  stepsIntro?: string;
  steps?: { label: string; title: string; desc: string }[];
  finalCtaTitle?: string;
  finalCtaDescription?: string;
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
  "303": ["Denver", "CO", "1,400+ numbers available"],
  "617": ["Boston", "MA", "1,200+ numbers available"],
  "857": ["Boston", "MA", "1,500+ numbers available"],
  "212": ["Manhattan", "NY", "900+ numbers available"],
  "312": ["Chicago", "IL", "1,000+ numbers available"],
  "415": ["San Francisco", "CA", "1,300+ numbers available"],
  "213": ["Los Angeles", "CA", "800+ numbers available"],
  "305": ["Miami", "FL", "1,100+ numbers available"],
  "404": ["Atlanta", "GA", "1,200+ numbers available"],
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
  "507": ["Rochester", "MN", "1,100+ numbers available"],
  "315": ["Syracuse", "NY", "1,300+ numbers available"],
  "203": ["Bridgeport", "CT", "1,100+ numbers available"],
  "939": ["San Juan", "PR", "1,000+ numbers available"],
  "785": ["Topeka", "KS", "1,200+ numbers available"],
  "218": ["Duluth", "MN", "1,300+ numbers available"],
};

// Rich overrides for flagship codes.
const DETAILS: Record<string, Partial<AreaCodeData>> = {
  "415": {
    region: "San Francisco & Marin County",
    timeZone: "Pacific Time (PT)",
    majorCities: "San Francisco, San Rafael, Novato",
    overlayCode: "Overlay for area code 628",
    numberPool: "1,300+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 415 Business Number | AI Answering for San Francisco, CA",
    seoDescription:
      "Get a local 415 San Francisco business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across the Bay Area. Start free.",
    canonicalSlug: "area-code-415-san-francisco-ca",
    heroTitle: "Get a San Francisco, CA 415 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 415 serves businesses across San Francisco and Marin County, including San Rafael, Novato, Sausalito, and Mill Valley. Bring an AI receptionist onto a local 415 line and it'll take every call, fill your booking calendar, and separate the leads worth chasing from the noise, all without you lifting the phone.",
    trialCtaLabel: "Start 14-Day Free Trial ->",
    finalCtaLabel: "Book a 15-min call ->",
    finalCtaTitle: "A Call That Rings Out in San Francisco Doesn't Wait Around for a Callback.",
    finalCtaDescription:
      "Bay Area businesses are already putting AI on the phones, so calls get picked up before they ever reach voicemail.",
    about: [
      "Area code 415 serves San Francisco and the communities across the Golden Gate in Marin County. It's one of the original 86 area codes from 1947, and back then it covered a huge swath of Northern and Central California, San Francisco included, long before the state needed dozens of separate codes.",
      "Growth eventually caught up with it. In 1997, the South Bay and Peninsula split off into what became 650, trimming 415 down to roughly its current footprint. By 2015, even that smaller territory was running low on combinations, so 628 arrived as an overlay covering the exact same ground. A 415 number today is arguably the most recognizable area code in the country outside of New York, shorthand for San Francisco itself in a way few other codes can claim.",
    ],
    coverage: [
      { city: "San Francisco", county: "San Francisco", zips: "94102 - 94188", businesses: "~68,000" },
      { city: "San Rafael", county: "Marin", zips: "94901 - 94903", businesses: "~6,200" },
      { city: "Novato", county: "Marin", zips: "94945 - 94949", businesses: "~3,800" },
      { city: "Daly City", county: "San Mateo", zips: "94014 - 94015", businesses: "~4,900" },
      { city: "Mill Valley", county: "Marin", zips: "94941", businesses: "~2,100" },
      { city: "Sausalito", county: "Marin", zips: "94965", businesses: "~1,600" },
      { city: "Tiburon", county: "Marin", zips: "94920", businesses: "~1,300" },
      { city: "Corte Madera", county: "Marin", zips: "94925", businesses: "~1,400" },
      { city: "San Anselmo", county: "Marin", zips: "94960", businesses: "~1,100" },
      { city: "Fairfax", county: "Marin", zips: "94930", businesses: "~700" },
      { city: "Larkspur", county: "Marin", zips: "94939", businesses: "~1,000" },
      { city: "Belvedere", county: "Marin", zips: "94920", businesses: "~500" },
    ],
    coverageNote:
      "This covers the largest population centers in the 415 region. The full 415 footprint spans San Francisco County, most of Marin County, and a small slice of northeastern San Mateo County.",
    spamStats: {
      reports: "1,620 total",
      flaggedPrefixes: "415-209, 415-475",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 415 Business Line", pct: 85 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 52 },
      { label: "Out-of-State / Unverified Number", pct: 18 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 5 },
    ],
    sampleNumbers: ["(415) 209-6743", "(415) 475-8021", "(415) 356-9147", "(415) 821-5936"],
    whyIntro:
      "Few area codes in the country carry the instant recognition 415 does, and that's exactly why over 1,500 Bay Area businesses keep their calls running through one instead of settling for the newer 628 overlay.",
    whyAnswerRates: [
      { label: "Local 415 Number", pct: 87 },
      { label: "Toll-Free 415-Area Number", pct: 26 },
      { label: "Out-of-State Number", pct: 17 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "303", region: "Denver, CO" },
      { code: "785", region: "Topeka, KS" },
      { code: "507", region: "Rochester, MN" },
      { code: "939", region: "San Juan, PR" },
    ],
    faqs: [
      { q: "Where is the 415 area code located geographically?", a: "San Francisco and most of Marin County, plus a small corner of northeastern San Mateo County, covering San Rafael, Novato, Sausalito, Mill Valley, Daly City, and Tiburon." },
      { q: "What time zone is the 415 area code in?", a: "Pacific Time (PT), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 415 vanity number?", a: "Yes, the builder lets you search current availability and hold onto a memorable or sequential pattern the moment you find one." },
      { q: "Do I need a physical office in San Francisco to use a 415 number?", a: "No. Your 415 number runs entirely through cloud-based AI calling, so you can operate from anywhere while still presenting a genuine San Francisco presence to callers." },
      { q: "Can I have multiple 415 numbers for different marketing campaigns?", a: "Yes, run a separate number for each campaign and track them individually to see exactly what's converting." },
      { q: "How does the AI receptionist sound to callers?", a: "Warm and conversational, closer to a well-trained front-desk hire than a phone menu." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it links straight into your calendar and books, reschedules, or confirms appointments while the call is still happening." },
    ],
  },
  "303": {
    region: "Denver Metro, Colorado",
    timeZone: "Mountain Time (MT)",
    majorCities: "Denver, Aurora, Boulder",
    overlayCode: "Overlay for area codes 720 & 983",
    numberPool: "1,400+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 303 Business Number | AI Answering for Denver, CO",
    seoDescription:
      "Get a local 303 Denver business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across the Denver metro. Start free.",
    canonicalSlug: "area-code-303-denver-co",
    heroTitle: "Get a Denver, CO 303 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 303 serves businesses across the Denver metro, including Denver, Aurora, Boulder, Lakewood, and Arvada. Set up a local 303 number, hand the phones to an AI receptionist, and watch it handle bookings, screen incoming leads, and keep the line open long after your team has gone home.",
    trialCtaLabel: "Start 14-Day Free Trial ->",
    finalCtaLabel: "Book a 15-min call ->",
    finalCtaTitle: "A Missed Call in Denver Is a Customer Someone Else Answers First.",
    finalCtaDescription:
      "Businesses across the Denver metro are already letting AI cover the phones, so no call goes unanswered while you're busy running the business.",
    about: [
      "Area code 303 serves the Denver metro. It's one of the original 86 area codes handed out in 1947, and for its first forty years it covered every phone in Colorado, mountain towns and all. That changed in 1988 when the southeastern part of the state split off, the first sign that a single code couldn't keep up with a state growing as fast as Colorado was.",
      "303 has since become the anchor of a three-code overlay complex, the most crowded number setup in the state. Denver's explosive growth through the 1990s brought 720 online in 1998, and by 2022 even that wasn't enough, so 983 joined as a second overlay. All three codes now share the exact same Denver-Boulder-Aurora footprint, though 303 remains the one locals reach for first, the number tied to the Mile High City since the beginning.",
    ],
    coverage: [
      { city: "Denver", county: "Denver", zips: "80201 - 80299", businesses: "~42,000" },
      { city: "Aurora", county: "Arapahoe", zips: "80010 - 80019", businesses: "~11,600" },
      { city: "Boulder", county: "Boulder", zips: "80301 - 80305", businesses: "~8,900" },
      { city: "Lakewood", county: "Jefferson", zips: "80211 - 80235", businesses: "~9,200" },
      { city: "Arvada", county: "Jefferson", zips: "80001 - 80007", businesses: "~6,400" },
      { city: "Westminster", county: "Adams", zips: "80020 - 80031", businesses: "~5,800" },
      { city: "Centennial", county: "Arapahoe", zips: "80111 - 80112", businesses: "~4,900" },
      { city: "Longmont", county: "Boulder", zips: "80501 - 80504", businesses: "~4,300" },
      { city: "Littleton", county: "Arapahoe", zips: "80120 - 80130", businesses: "~4,100" },
      { city: "Broomfield", county: "Broomfield", zips: "80020 - 80023", businesses: "~3,600" },
      { city: "Castle Rock", county: "Douglas", zips: "80104 - 80109", businesses: "~3,900" },
      { city: "Golden", county: "Jefferson", zips: "80401 - 80403", businesses: "~2,700" },
    ],
    coverageNote:
      "This covers the largest population centers in the 303 region. The full 303 footprint spans roughly 12 counties across the Denver metro, from the front range foothills to the eastern plains, and includes dozens of additional suburbs and smaller cities beyond this list.",
    spamStats: {
      reports: "1,380 total",
      flaggedPrefixes: "303-214, 303-489",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 303 Business Line", pct: 85 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 52 },
      { label: "Out-of-State / Unverified Number", pct: 18 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 6 },
    ],
    sampleNumbers: ["(303) 214-6058", "(303) 489-7123", "(303) 356-9042", "(303) 821-5940"],
    whyIntro:
      "A code with this much history is hard to compete with, over 1,400 businesses across the Denver metro currently route calls through a local 303 line, backed by nearly 80 years of regional recognition that neither 720 nor 983 has had time to match.",
    whyAnswerRates: [
      { label: "Local 303 Number", pct: 87 },
      { label: "Toll-Free 303-Area Number", pct: 25 },
      { label: "Out-of-State Number", pct: 16 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "315", region: "Syracuse, NY" },
      { code: "939", region: "San Juan, PR" },
      { code: "203", region: "Bridgeport, CT" },
      { code: "218", region: "Duluth, MN" },
    ],
    faqs: [
      { q: "Where is the 303 area code located geographically?", a: "The Denver metro area, covering Denver, Aurora, Boulder, Lakewood, Arvada, Westminster, Centennial, Longmont, Littleton, Broomfield, Castle Rock, and Golden." },
      { q: "What time zone is the 303 area code in?", a: "Mountain Time (MT), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 303 vanity number?", a: "Yes, the setup flow lets you search current inventory and reserve a memorable sequence on the spot." },
      { q: "Do I need a physical office in Denver to use a 303 number?", a: "No. Your 303 number runs entirely through cloud-based AI calling, so you can operate from anywhere while still showing up local to Denver metro callers." },
      { q: "Can I have multiple 303 numbers for different marketing campaigns?", a: "Yes, set up separate numbers per campaign and track each independently to see which one's actually converting." },
      { q: "How does the AI receptionist sound to callers?", a: "Natural and personable, more like a well-trained receptionist than an automated menu." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it hooks into your calendar directly and books, reschedules, or confirms appointments as the call unfolds." },
    ],
  },
  "203": {
    region: "Southwestern Connecticut",
    majorCities: "Bridgeport, New Haven, Stamford",
    overlayCode: "Area Code 475",
    numberPool: "1,100+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 203 Business Number | AI Answering for Bridgeport, CT",
    seoDescription:
      "Get a local 203 Bridgeport or New Haven business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across southwestern Connecticut. Start free.",
    canonicalSlug: "area-code-203-bridgeport-ct",
    heroTitle: "Get a Bridgeport, CT 203 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Reserve a 203 number covering Bridgeport, New Haven, and Stamford, connect it to an AI receptionist, and stop handing calls off to voicemail. It picks up around the clock, books appointments, screens leads, and forwards the ones that matter to you directly.",
    trialCtaLabel: "Start 30-Day Free Trial →",
    finalCtaLabel: "Book a 30-min call →",
    about: [
      "203 is Connecticut's founding area code, dating back to 1947, and for decades it was the only one the state ever needed, covering everything from the New York border to the Massachusetts line. Today it's narrowed down to the southwestern corner: Bridgeport, New Haven, Stamford, Norwalk, and Waterbury.",
      "That narrowing happened in two stages. A 1995 split carved off the eastern and central portions of the state into a separate code, and by 2009, growing demand for numbers in Fairfield and New Haven counties led to a second code, 475, layered directly on top of 203's remaining territory. So a 203 number now signals something specific: a business rooted in Connecticut's most densely populated, economically active stretch, close to Manhattan but distinctly its own market.",
    ],
    coverage: [
      { city: "Bridgeport", county: "Fairfield", zips: "06601 – 06610", businesses: "~11,400" },
      { city: "New Haven", county: "New Haven", zips: "06501 – 06525", businesses: "~15,200" },
      { city: "Stamford", county: "Fairfield", zips: "06901 – 06907", businesses: "~13,800" },
      { city: "Norwalk", county: "Fairfield", zips: "06850 – 06856", businesses: "~8,900" },
      { city: "Waterbury", county: "New Haven", zips: "06701 – 06725", businesses: "~7,600" },
      { city: "Danbury", county: "Fairfield", zips: "06810 – 06813", businesses: "~6,300" },
    ],
    spamStats: {
      reports: "1,150 total",
      flaggedPrefixes: "203-217, 203-488",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 203 Business Line", pct: 85 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 52 },
      { label: "Out-of-State / Unverified Number", pct: 18 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 6 },
    ],
    whyIntro:
      "More than 1,100 businesses across Fairfield and New Haven counties already route their calls through a local 203 number, drawing on decades of regional recognition that a newer overlay code simply hasn't yet built up.",
    whyAnswerRates: [
      { label: "Local 203 Number", pct: 87 },
      { label: "Toll-Free 203-Area Number", pct: 25 },
      { label: "Out-of-State Number", pct: 16 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "212", region: "New York, NY" },
      { code: "718", region: "New York Outer Boroughs, NY" },
      { code: "617", region: "Boston, MA" },
      { code: "857", region: "Boston, MA" },
      { code: "315", region: "Syracuse, NY" },
    ],
    faqs: [
      { q: "Where is the 203 area code located geographically?", a: "Southwestern Connecticut, covering Bridgeport, New Haven, Stamford, Norwalk, Waterbury, and Danbury across Fairfield and New Haven counties." },
      { q: "What time zone is the 203 area code in?", a: "Eastern Time (ET), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 203 vanity number?", a: "Yes, you can browse live inventory and reserve an available vanity or sequential number as part of setup." },
      { q: "Do I need a physical office in Bridgeport or New Haven to use a 203 number?", a: "No. Your 203 number runs entirely through cloud-based AI calling, so you can operate from anywhere while still presenting a local Connecticut presence to callers." },
      { q: "Can I have multiple 203 numbers for different marketing campaigns?", a: "Yes, you can provision as many as you need and track each one separately to see exactly which campaign is generating calls." },
      { q: "How does the AI receptionist sound to callers?", a: "Conversational, closer to a well-trained front-desk hire than an automated menu system." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it connects directly to your calendar and books, reschedules, or confirms appointments while the call is still happening." },
    ],
  },
  "939": {
    region: "San Juan & All of Puerto Rico",
    majorCities: "San Juan, Bayamón, Ponce",
    overlayCode: "Area Code 787",
    numberPool: "1,000+ numbers ready",
    established: "2001",
    seoTitle: "Area Code 939 Business Number | AI Answering for San Juan, PR",
    seoDescription:
      "Get a local 939 Puerto Rico business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across San Juan and the island. Start free.",
    canonicalSlug: "area-code-939-san-juan-pr",
    heroTitle: "Get a San Juan, PR 939 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Claim a Puerto Rico-area 939 number in minutes, plug in an AI receptionist, and stop losing customers to voicemail. It answers every call, books appointments, qualifies leads, and routes the important ones straight to you, day or night.",
    trialCtaLabel: "Start 30-Day Free Trial →",
    finalCtaLabel: "Book a 30-min call →",
    about: [
      "939 is one of two area codes serving Puerto Rico, put into service in 2001 as an overlay to 787, the island's original code since 1996. It doesn't cover a single city or region the way most U.S. area codes do; it shares the entire island with 787, from San Juan down to Ponce and everywhere in between.",
      "787 was running out of numbers fast, thanks to the explosion of cell phones and dial-up internet lines in the late 1990s, so regulators added 939 directly on top rather than splitting the island into separate zones. That's why a 939 number and a 787 number can belong to neighbors on the same street: they're two codes covering identical ground, which is also why every call here, even a local one, needs the full area code dialed.",
    ],
    coverage: [
      { city: "San Juan", county: "San Juan", zips: "00901 – 00936", businesses: "~31,000" },
      { city: "Bayamón", county: "Bayamón", zips: "00956 – 00961", businesses: "~9,800" },
      { city: "Ponce", county: "Ponce", zips: "00716 – 00733", businesses: "~7,400" },
      { city: "Caguas", county: "Caguas", zips: "00725 – 00727", businesses: "~5,100" },
      { city: "Carolina", county: "Carolina", zips: "00979 – 00987", businesses: "~6,600" },
      { city: "Guaynabo", county: "Guaynabo", zips: "00965 – 00971", businesses: "~4,900" },
    ],
    spamStats: {
      reports: "860 total",
      flaggedPrefixes: "939-208, 939-402",
      trend: "Top 25% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 939 Business Line", pct: 83 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 50 },
      { label: "Out-of-Territory / Unverified Number", pct: 16 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 6 },
    ],
    whyIntro:
      "Over 1,000 Puerto Rico businesses already run their calls through a local 939 number, with the same built-in trust as an established island number, but with a lot more inventory left to claim than the older 787 code.",
    whyAnswerRates: [
      { label: "Local 939 Number", pct: 85 },
      { label: "Toll-Free 939-Area Number", pct: 23 },
      { label: "Out-of-Territory Number", pct: 14 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "305", region: "Miami, FL" },
      { code: "404", region: "Atlanta, GA" },
      { code: "212", region: "New York, NY" },
      { code: "718", region: "New York Outer Boroughs, NY" },
      { code: "203", region: "Bridgeport, CT" },
    ],
    faqs: [
      { q: "Where is the 939 area code located geographically?", a: "It covers all of Puerto Rico, sharing the same territory as 787, with the largest population centers in San Juan, Bayamón, and Ponce." },
      { q: "What time zone is the 939 area code in?", a: "Atlantic Standard Time (AST). Puerto Rico does not observe Daylight Saving Time, so the offset from the U.S. mainland shifts depending on the season." },
      { q: "Can I get a specific, memorable 939 vanity number?", a: "Yes, you can search live inventory and reserve an available vanity or sequential number during setup." },
      { q: "Do I need a physical office in San Juan to use a 939 number?", a: "No. Your 939 number runs entirely through cloud-based AI calling, so you can operate it from anywhere while still showing up local to Puerto Rico callers." },
      { q: "Can I have multiple 939 numbers for different marketing campaigns?", a: "Yes, set up as many as you need, each tracked separately, so you know exactly which campaign is driving which calls." },
      { q: "How does the AI receptionist sound to callers?", a: "Natural, like a trained human receptionist on a normal call, not a robotic phone tree reading a script." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it syncs directly with your calendar to book, reschedule, and confirm appointments as calls come in, in real time." },
    ],
  },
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
      { code: "212", region: "New York, NY" },
      { code: "718", region: "New York Outer Boroughs, NY" },
      { code: "617", region: "Boston, MA" },
      { code: "857", region: "Boston, MA" },
      { code: "203", region: "Bridgeport, CT" },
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
  "785": {
    region: "Northeast Kansas",
    timeZone: "Central Standard Time (CT)",
    majorCities: "Topeka, Manhattan, Lawrence",
    overlayCode: "Standalone (no overlay)",
    numberPool: "1,200+ numbers ready",
    established: "1997",
    seoTitle: "Area Code 785 Business Number | AI Answering for Topeka, KS",
    seoDescription:
      "Get a local 785 Topeka or Lawrence business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across northern Kansas. Start free.",
    canonicalSlug: "area-code-785-topeka-ks",
    heroTitle: "Get a Topeka, KS 785 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Pick up a 785 number covering Topeka, Lawrence, and Manhattan, wire it to an AI receptionist, and quit sending customers to voicemail. Calls get answered day and night, appointments get booked, and only the leads worth your time land in your inbox.",
    trialCtaLabel: "Start 14-Day Free Trial →",
    finalCtaLabel: "Book a 30-min call →",
    finalCtaTitle: "Every Ring You Miss Is a Customer Someone Else Answers.",
    finalCtaDescription:
      "Businesses across northern Kansas are already putting AI on the phones, so calls get picked up before they ever hit voicemail.",
    about: [
      "785 covers the northern half of Kansas, stretching from the Colorado border in the west, across Topeka and Lawrence, to the Missouri line in the east, deliberately leaving out the Kansas City metro on its way through. It's the number tied to the state capital and to the university towns that anchor this stretch of the state.",
      "Unlike a lot of newer numbering setups elsewhere, Kansas never went the overlay route. When 913 started running short on numbers back in 1997, the state simply carved out a fresh territory rather than stacking a second code over the same ground. 785 was the result, a clean split rather than a shared pool, which means a 785 number is genuinely and exclusively tied to this part of Kansas, with no competing code answering calls from the same streets.",
    ],
    coverage: [
      { city: "Topeka", county: "Shawnee", zips: "66601 – 66636", businesses: "~13,900" },
      { city: "Lawrence", county: "Douglas", zips: "66044 – 66049", businesses: "~7,200" },
      { city: "Manhattan", county: "Riley", zips: "66502 – 66506", businesses: "~5,800" },
      { city: "Salina", county: "Saline", zips: "67401 – 67402", businesses: "~4,300" },
      { city: "Hays", county: "Ellis", zips: "67601", businesses: "~2,600" },
      { city: "Junction City", county: "Geary", zips: "66441", businesses: "~2,100" },
    ],
    spamStats: {
      reports: "710 total",
      flaggedPrefixes: "785-224, 785-390",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 785 Business Line", pct: 84 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 51 },
      { label: "Out-of-State / Unverified Number", pct: 17 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 6 },
    ],
    sampleNumbers: ["(785) 224-6013", "(785) 390-8427", "(785) 517-2935", "(785) 803-4416"],
    whyIntro:
      "More than 1,000 businesses across northern Kansas already run calls through a local 785 number, leaning on a code that's been the region's only phone identity since 1997, with no overlay competing for the same recognition.",
    whyAnswerRates: [
      { label: "Local 785 Number", pct: 86 },
      { label: "Toll-Free 785-Area Number", pct: 24 },
      { label: "Out-of-State Number", pct: 15 },
      { label: "Unknown / VoIP", pct: 6 },
    ],
    surrounding: [
      { code: "816", region: "Kansas City, MO" },
      { code: "314", region: "St. Louis, MO" },
      { code: "303", region: "Denver, CO" },
      { code: "214", region: "Dallas, TX" },
      { code: "713", region: "Houston, TX" },
    ],
    faqs: [
      { q: "Where is the 785 area code located geographically?", a: "Northern and northeastern Kansas, covering Topeka, Lawrence, Manhattan, Salina, Hays, and Junction City, but excluding the Kansas City metro area." },
      { q: "What time zone is the 785 area code in?", a: "Central Time (CT), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 785 vanity number?", a: "Yes, you can browse live inventory and reserve an available vanity or sequential number as part of setup." },
      { q: "Do I need a physical office in Topeka to use a 785 number?", a: "No. Your 785 number runs entirely through cloud-based AI calling, so you can operate from anywhere while still showing up local to northern Kansas callers." },
      { q: "Can I have multiple 785 numbers for different marketing campaigns?", a: "Yes, provision as many as you need and track each one separately to see which campaign is actually driving calls." },
      { q: "How does the AI receptionist sound to callers?", a: "Natural and conversational, more like a trained front-desk hire than a phone tree reading off a script." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it connects directly to your calendar and books, reschedules, or confirms appointments while the caller is still on the line." },
    ],
  },
  "218": {
    region: "Northern Minnesota",
    timeZone: "Central Standard Time (CT)",
    majorCities: "Duluth, Bemidji, Brainerd",
    overlayCode: "None (standalone code)",
    numberPool: "1,300+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 218 Business Number | AI Answering for Duluth, MN",
    seoDescription:
      "Get a local 218 Duluth business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across northern Minnesota. Start free.",
    canonicalSlug: "area-code-218-duluth-mn",
    heroTitle: "Get a Duluth, MN 218 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 218 serves businesses across northern Minnesota, including Duluth, Brainerd, Bemidji, Grand Rapids, and International Falls. Get a local 218 number, connect it to an AI receptionist, and let it answer calls, book appointments, and qualify leads around the clock, so nothing gets missed while you're busy running the business.",
    trialCtaLabel: "Start 30-Day Free Trial ->",
    finalCtaLabel: "Book a 30-min call ->",
    finalCtaTitle: "A Missed Call in Duluth Is a Customer Calling Someone Else Next.",
    finalCtaDescription:
      "Businesses across northern Minnesota are already letting AI cover the phones, so no call goes unanswered while you're busy running the business.",
    about: [
      "Area code 218 serves northern Minnesota. It was handed to this stretch of the state back in 1947, right when the original numbering plan was being drawn up, and it's held that ground ever since. Geographically, it's one of the biggest area codes in the entire country, stretching from the North Dakota border in the west to the shores of Lake Superior in the east, and up to the Canadian line in the north.",
      "Where the Twin Cities metro eventually needed several codes to keep up with its population, northern Minnesota never did. There's no overlay here, no second code sharing the same streets, just one territory that's remained largely untouched since it was first drawn. That stability is part of why a 218 number still reads as unmistakably northern Minnesota, tied to Duluth's port, the Iron Range towns like Hibbing, Virginia, and Eveleth, the lakes region around Bemidji and Park Rapids, and the small cities scattered from Fergus Falls to International Falls.",
    ],
    coverage: [
      { city: "Duluth", county: "St. Louis", zips: "55801 - 55816", businesses: "~9,700" },
      { city: "Moorhead", county: "Clay", zips: "56560 - 56563", businesses: "~3,900" },
      { city: "Bemidji", county: "Beltrami", zips: "56601", businesses: "~2,800" },
      { city: "Brainerd", county: "Crow Wing", zips: "56401", businesses: "~2,600" },
      { city: "Hibbing", county: "St. Louis", zips: "55746", businesses: "~1,900" },
      { city: "Grand Rapids", county: "Itasca", zips: "55744", businesses: "~1,700" },
      { city: "International Falls", county: "Koochiching", zips: "56649", businesses: "~900" },
      { city: "Fergus Falls", county: "Otter Tail", zips: "56537", businesses: "~1,400" },
      { city: "Detroit Lakes", county: "Becker", zips: "56501", businesses: "~1,300" },
      { city: "Virginia", county: "St. Louis", zips: "55792", businesses: "~1,100" },
      { city: "Cloquet", county: "Carlton", zips: "55720", businesses: "~1,200" },
      { city: "Two Harbors", county: "Lake", zips: "55616", businesses: "~700" },
      { city: "Hermantown", county: "St. Louis", zips: "55811", businesses: "~1,000" },
      { city: "Eveleth", county: "St. Louis", zips: "55734", businesses: "~600" },
      { city: "Ely", county: "St. Louis", zips: "55731", businesses: "~500" },
      { city: "Park Rapids", county: "Hubbard", zips: "56470", businesses: "~800" },
    ],
    coverageNote:
      "This covers the largest population centers in the 218 region. The full 218 footprint stretches across 32 counties and includes 200+ additional smaller cities and townships throughout northern Minnesota, from the North Dakota border to the shores of Lake Superior.",
    spamStats: {
      reports: "640 total",
      flaggedPrefixes: "218-209, 218-390",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 218 Business Line", pct: 84 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 51 },
      { label: "Out-of-State / Unverified Number", pct: 17 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 6 },
    ],
    sampleNumbers: ["(218) 209-6714", "(218) 390-8523", "(218) 461-2937", "(218) 758-4416"],
    whyIntro:
      "More than 1,200 businesses across northern Minnesota already run their calls through a local 218 number, drawing on a code that's covered this exact ground, unchanged, since 1947.",
    whyAnswerRates: [
      { label: "Local 218 Number", pct: 86 },
      { label: "Toll-Free 218-Area Number", pct: 24 },
      { label: "Out-of-State Number", pct: 15 },
      { label: "Unknown / VoIP", pct: 6 },
    ],
    surrounding: [
      { code: "612", region: "Minneapolis, MN" },
      { code: "651", region: "St. Paul, MN" },
      { code: "763", region: "Brooklyn Park, MN" },
      { code: "952", region: "Bloomington, MN" },
      { code: "320", region: "St. Cloud, MN" },
    ],
    faqs: [
      { q: "Where is the 218 area code located geographically?", a: "Northern Minnesota, covering Duluth, Moorhead, Bemidji, Brainerd, Hibbing, Grand Rapids, International Falls, Fergus Falls, Detroit Lakes, Virginia, Cloquet, Two Harbors, Hermantown, Eveleth, Ely, and Park Rapids, stretching from the North Dakota border to Lake Superior." },
      { q: "What time zone is the 218 area code in?", a: "Central Time (CT), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 218 vanity number?", a: "Yes, you can browse live inventory and reserve an available vanity or sequential number as part of setup." },
      { q: "Do I need a physical office in Duluth to use a 218 number?", a: "No. Your 218 number runs entirely through cloud-based AI calling, so you can operate from anywhere while still showing up local to northern Minnesota callers." },
      { q: "Can I have multiple 218 numbers for different marketing campaigns?", a: "Yes, provision as many as you need and track each one separately to see exactly which campaign is generating calls." },
      { q: "How does the AI receptionist sound to callers?", a: "Natural and conversational, closer to a trained front-desk hire than an automated phone tree." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it connects directly to your calendar and books, reschedules, or confirms appointments while the caller is still on the line." },
    ],
  },
  "507": {
    region: "Southern Minnesota",
    timeZone: "Central Standard Time (CT)",
    majorCities: "Rochester, Mankato, Winona",
    overlayCode: "Area Code 924",
    numberPool: "1,100+ numbers ready",
    established: "1954",
    seoTitle: "Area Code 507 Business Number | AI Answering for Rochester, MN",
    seoDescription:
      "Get a local 507 Rochester or Mankato business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across southern Minnesota. Start free.",
    canonicalSlug: "area-code-507-rochester-mn",
    heroTitle: "Get a Rochester, MN 507 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 507 serves businesses across southern Minnesota, including Rochester, Mankato, Winona, Owatonna, and Albert Lea. Get a local 507 number, connect it to an AI receptionist, and let it answer calls, book appointments, and qualify leads around the clock, so nothing gets missed while you're busy running the business.",
    trialCtaLabel: "Start 30-Day Free Trial →",
    finalCtaLabel: "Book a 30-min call →",
    finalCtaTitle: "Every Unanswered Call in Rochester Is a Customer Someone Else Picks Up.",
    finalCtaDescription:
      "Businesses across southern Minnesota are already putting AI on the phones, so calls get answered before they ever reach voicemail.",
    about: [
      "Area code 507 serves southern Minnesota. It's carved a home there since 1954, when it was split off from the state's two original codes to give the southern tier, everything from Rochester's medical corridor to the farm towns near the Iowa border, its own identity. It was the third area code Minnesota ever needed.",
      "For seventy years, 507 stood on its own the same way 218 and 785 still do today. That changed in August 2024, when a new code, 924, was layered on top as an overlay, Minnesota's first. The reason was straightforward: with Rochester's continued growth and the wider region's steady demand for new numbers, 507 simply started running low. So while a 507 number still carries the region's original identity, expect to see 924 numbers showing up alongside it more often going forward.",
    ],
    coverage: [
      { city: "Rochester", county: "Olmsted", zips: "55901 – 55906", businesses: "~10,800" },
      { city: "Mankato", county: "Blue Earth", zips: "56001 – 56002", businesses: "~4,700" },
      { city: "Winona", county: "Winona", zips: "55987", businesses: "~2,900" },
      { city: "Owatonna", county: "Steele", zips: "55060", businesses: "~2,400" },
      { city: "Austin", county: "Mower", zips: "55912", businesses: "~2,200" },
      { city: "Albert Lea", county: "Freeborn", zips: "56007", businesses: "~1,800" },
      { city: "Faribault", county: "Rice", zips: "55021", businesses: "~2,000" },
      { city: "Northfield", county: "Rice", zips: "55057", businesses: "~1,900" },
      { city: "Worthington", county: "Nobles", zips: "56187", businesses: "~1,300" },
      { city: "New Ulm", county: "Brown", zips: "56073", businesses: "~1,600" },
      { city: "Fairmont", county: "Martin", zips: "56031", businesses: "~1,100" },
      { city: "Red Wing", county: "Goodhue", zips: "55066", businesses: "~1,500" },
    ],
    coverageNote:
      "This covers the largest population centers in the 507 region. The full 507 footprint stretches across roughly 20 counties in Minnesota's southern tier, from the Iowa border north toward the Twin Cities, and includes dozens of smaller cities and townships beyond this list.",
    spamStats: {
      reports: "790 total",
      flaggedPrefixes: "507-217, 507-402",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 507 Business Line", pct: 84 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 51 },
      { label: "Out-of-State / Unverified Number", pct: 17 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 6 },
    ],
    sampleNumbers: ["(507) 217-6042", "(507) 402-8317", "(507) 559-2841", "(507) 831-4720"],
    whyIntro:
      "More than 1,000 businesses across southern Minnesota already run their calls through a local 507 number, drawing on seven decades of regional recognition the newer 924 overlay hasn't had time to build yet.",
    whyAnswerRates: [
      { label: "Local 507 Number", pct: 86 },
      { label: "Toll-Free 507-Area Number", pct: 24 },
      { label: "Out-of-State Number", pct: 15 },
      { label: "Unknown / VoIP", pct: 6 },
    ],
    surrounding: [
      { code: "612", region: "Minneapolis, MN" },
      { code: "651", region: "St. Paul, MN" },
      { code: "952", region: "Bloomington, MN" },
      { code: "320", region: "St. Cloud, MN" },
      { code: "218", region: "Duluth, MN" },
    ],
    faqs: [
      { q: "Where is the 507 area code located geographically?", a: "Southern Minnesota, covering Rochester, Mankato, Winona, Owatonna, Austin, Albert Lea, Faribault, Northfield, Worthington, New Ulm, Fairmont, and Red Wing, stretching from the Iowa border toward the Twin Cities." },
      { q: "What time zone is the 507 area code in?", a: "Central Time (CT), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 507 vanity number?", a: "Yes, you can browse live inventory and reserve an available vanity or sequential number as part of setup." },
      { q: "Do I need a physical office in Rochester to use a 507 number?", a: "No. Your 507 number runs entirely through cloud-based AI calling, so you can operate from anywhere while still showing up local to southern Minnesota callers." },
      { q: "Can I have multiple 507 numbers for different marketing campaigns?", a: "Yes, provision as many as you need and track each one separately to see exactly which campaign is generating calls." },
      { q: "How does the AI receptionist sound to callers?", a: "Natural and conversational, closer to a trained front-desk hire than an automated phone tree." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it connects directly to your calendar and books, reschedules, or confirms appointments while the caller is still on the line." },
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
    region: "Boston & Inner Metro",
    timeZone: "Eastern Time (ET)",
    majorCities: "Boston, Cambridge, Brookline",
    overlayCode: "Overlay for area code 857",
    numberPool: "1,200+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 617 Business Number | AI Answering for Boston, MA",
    seoDescription:
      "Get a local 617 Boston business number answered 24/7 by AI. Capture leads, book appointments, and build local trust across the Boston metro. Start free.",
    canonicalSlug: "area-code-617-boston-ma",
    heroTitle: "Get a Boston, MA 617 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 617 serves businesses across Boston and the inner metro, including Cambridge, Brookline, Somerville, and Chelsea. Hand your calls to an AI receptionist on a local 617 line, and it'll pick up, fill your booking calendar, and flag the leads worth your attention, whether it's the middle of a workday or the middle of the night.",
    trialCtaLabel: "Start 14-Day Free Trial ->",
    finalCtaLabel: "Book a 15-min call ->",
    finalCtaTitle: "Boston Doesn't Wait for a Callback. Your Phones Shouldn't Either.",
    finalCtaDescription:
      "Over a thousand Boston-area businesses have already handed their calls to AI, and their customers notice the difference before they even hang up.",
    about: [
      "Area code 617 serves Boston and its closest neighbors. It goes back to 1947, part of the founding batch of 86 area codes, and covered the whole of Massachusetts before the state eventually needed more room and split off separate codes for everywhere outside the capital.",
      "By 2001, even the trimmed-down Boston footprint was filling up, so 857 arrived as an overlay to keep pace, sharing the same ground rather than carving out new territory. Boston's slice of 617 today holds the financial district, the hospitals, the universities packed into Cambridge and Brookline, a number that reads as authentically Boston to just about anyone who sees it.",
    ],
    coverage: [
      { city: "Boston", county: "Suffolk", zips: "02108 - 02137", businesses: "~92,000" },
      { city: "Cambridge", county: "Middlesex", zips: "02138 - 02142", businesses: "~18,500" },
      { city: "Brookline", county: "Norfolk", zips: "02445 - 02446", businesses: "~7,800" },
      { city: "Somerville", county: "Middlesex", zips: "02143 - 02145", businesses: "~6,900" },
      { city: "Chelsea", county: "Suffolk", zips: "02150", businesses: "~2,400" },
      { city: "Quincy", county: "Norfolk", zips: "02169 - 02171", businesses: "~5,600" },
      { city: "Newton", county: "Middlesex", zips: "02458 - 02468", businesses: "~5,100" },
      { city: "Revere", county: "Suffolk", zips: "02151", businesses: "~2,900" },
    ],
    coverageNote:
      "This covers the largest population centers in the 617 region. The full 617 footprint spans Suffolk County and parts of Middlesex and Norfolk counties, tucked inside Boston's inner ring.",
    spamStats: {
      reports: "1,420 total",
      flaggedPrefixes: "617-201, 617-555",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 617 Business Line", pct: 84 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 53 },
      { label: "Out-of-State / Unverified Number", pct: 19 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 5 },
    ],
    sampleNumbers: ["(617) 584-1829", "(617) 367-9041", "(617) 429-7766", "(617) 805-5912"],
    whyIntro:
      "The trust built into a 617 number is hard to replicate, 1,200+ Boston companies already run their calls through one, drawing on the same legacy recognition as a number that's outlasted most of the businesses using it, with more inventory left to claim than you'd expect.",
    whyAnswerRates: [
      { label: "Local Number", pct: 87 },
      { label: "Toll-Free 617 Number", pct: 23 },
      { label: "Out-of-State Number", pct: 14 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "315", region: "Syracuse, NY" },
      { code: "939", region: "San Juan, PR" },
      { code: "507", region: "Rochester, MN" },
      { code: "785", region: "Topeka, KS" },
    ],
    faqs: [
      { q: "Where is the 617 area code located geographically?", a: "The 617 area code is primarily located in Massachusetts and covers Boston and its immediate surrounding communities." },
      { q: "What time zone is the 617 area code in?", a: "Eastern Time (ET)." },
      { q: "Can I get a specific, memorable 617 vanity number?", a: "Yes, current openings are searchable, and you can grab a memorable or sequential pattern the moment setup starts." },
      { q: "Do I need a physical office in Boston to use a 617 number?", a: "No. Everything runs on cloud-based AI calling, so you're free to work from wherever you actually are, while callers still see a Boston-based line ringing through." },
      { q: "Can I have multiple 617 numbers for different marketing campaigns?", a: "Yes, put a distinct number behind each campaign and track them on their own, so you can see exactly which one is pulling its weight." },
      { q: "How does the Callacy AI receptionist sound to callers?", a: "Steady and personable, more like a receptionist who's worked the desk for years than a system reading off a script." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it plugs into your calendar directly and can book, move, or confirm appointments while the caller is still on the line." },
    ],
  },
  "857": {
    region: "Boston & Inner Metro",
    timeZone: "Eastern Time (ET)",
    majorCities: "Boston, Cambridge, Brookline",
    overlayCode: "Overlay partner: area code 617",
    numberPool: "1,500+ numbers ready",
    established: "2001",
    seoTitle: "Area Code 857 | Boston Business Phone Numbers",
    seoDescription:
      "Claim a local 857 number for your Boston business in minutes. AI answers every call, books appointments, and qualifies leads, 24/7. No setup fees.",
    canonicalSlug: "area-code-857-boston-ma",
    heroTitle: "Get a Boston, MA 857 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 857 covers the same Boston footprint as 617, stretching into Cambridge, Brookline, Somerville, and Chelsea. Set an AI receptionist loose on a local 857 line and it takes the calls, fills the calendar, and sorts real opportunities from the rest, whether your team's at the desk or long gone for the night.",
    trialCtaLabel: "Start 14-Day Free Trial ->",
    finalCtaLabel: "Book a 15-min call ->",
    finalCtaTitle: "If Boston Businesses Can't Reach You, They'll Reach Someone Else.",
    finalCtaDescription:
      "AI-answered 857 lines are already handling calls for businesses across the metro, day and night, without a single one slipping to voicemail.",
    about: [
      "857 is Boston's second area code, dropped onto the city's numbering plan in 2001 once 617, the original from 1947, had nearly run out of fresh combinations to assign. Rather than splitting Boston into separate zones, regulators layered 857 directly over the same ground, an overlay rather than a carve-out.",
      "That means a business calling from 857 sits on identical footing to one calling from 617, same neighborhoods, same trust, same reach into the financial district, the hospitals, and the university corridors running through Cambridge and Brookline. The only real difference is age: 617 has two extra decades of recognition behind it, while 857 has simply become the number newer Boston businesses are more likely to get handed when they sign up.",
    ],
    coverage: [
      { city: "Boston", county: "Suffolk", zips: "02108 - 02137", businesses: "~92,000" },
      { city: "Cambridge", county: "Middlesex", zips: "02138 - 02142", businesses: "~18,500" },
      { city: "Brookline", county: "Norfolk", zips: "02445 - 02446", businesses: "~7,800" },
      { city: "Somerville", county: "Middlesex", zips: "02143 - 02145", businesses: "~6,900" },
      { city: "Chelsea", county: "Suffolk", zips: "02150", businesses: "~2,400" },
      { city: "Quincy", county: "Norfolk", zips: "02169 - 02171", businesses: "~5,600" },
      { city: "Newton", county: "Middlesex", zips: "02458 - 02468", businesses: "~5,100" },
      { city: "Revere", county: "Suffolk", zips: "02151", businesses: "~2,900" },
    ],
    coverageNote:
      "857 shares its entire footprint with 617, both codes cover Suffolk County and parts of Middlesex and Norfolk. There's no separate 857-only territory anywhere in the state.",
    spamStats: {
      reports: "1,290 total",
      flaggedPrefixes: "857-203, 857-441",
      trend: "Top 20% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 857 Business Line", pct: 83 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 50 },
      { label: "Out-of-State / Unverified Number", pct: 16 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 5 },
    ],
    sampleNumbers: ["(857) 203-6741", "(857) 441-8025", "(857) 356-9147", "(857) 812-5936"],
    whyIntro:
      "Plenty of Boston companies pick 857 simply because it's what's available when 617's best combinations are already claimed, and it carries exactly the same local weight with callers who never notice the difference between the two.",
    whyAnswerRates: [
      { label: "Local 857 Number", pct: 85 },
      { label: "Toll-Free 857 Number", pct: 22 },
      { label: "Out-of-State Number", pct: 13 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "415", region: "San Francisco, CA" },
      { code: "303", region: "Denver, CO" },
      { code: "203", region: "Bridgeport, CT" },
      { code: "507", region: "Rochester, MN" },
    ],
    faqs: [
      { q: "Where is the 857 area code located geographically?", a: "The same Boston metro footprint as 617, covering Boston, Cambridge, Brookline, Somerville, Chelsea, Quincy, Newton, and Revere." },
      { q: "What time zone is the 857 area code in?", a: "Eastern Time (ET)." },
      { q: "Can I get a specific, memorable 857 vanity number?", a: "Yes, browse what's currently open and reserve a sequential or memorable pattern as part of setup." },
      { q: "Do I need a physical office in Boston to use an 857 number?", a: "No. The whole thing operates through cloud-based AI calling, so your team can sit anywhere while the number itself still reads as Boston to anyone calling in." },
      { q: "Can I have multiple 857 numbers for different marketing campaigns?", a: "Yes, assign a separate number to each campaign and track them individually to see what's actually converting." },
      { q: "How does the Callacy AI receptionist sound to callers?", a: "Natural and easy to follow, closer to talking with a capable receptionist than navigating an automated menu." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it ties directly into your calendar and books, moves, or confirms appointments while the caller's still on the line." },
    ],
  },
  "212": {
    region: "Manhattan, New York City",
    timeZone: "Eastern Time (ET)",
    majorCities: "Manhattan, Roosevelt Island, Marble Hill",
    overlayCode: "Overlay partners: 646, 332 & 917",
    numberPool: "900+ numbers ready",
    established: "1947",
    seoTitle: "Manhattan 212 Number + AI Receptionist | Callacy",
    seoDescription:
      "Get a 212 number and an AI receptionist that never misses a call, day or night. Setup takes under 2 minutes. Start your free trial.",
    canonicalSlug: "area-code-212-manhattan-ny",
    heroTitle: "Get a Manhattan, NY 212 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 212 serves businesses across Manhattan, from the Financial District up through Midtown and Harlem. Put an AI receptionist behind a local 212 line and calls stop slipping past you, appointments fill in on their own, and the leads worth chasing rise to the top without anyone standing by the phone.",
    trialCtaLabel: "Start 14-Day Free Trial ->",
    finalCtaLabel: "Book a 15-min call ->",
    finalCtaTitle: "Manhattan Doesn't Slow Down, and Neither Should Your Phone Line.",
    finalCtaDescription:
      "Businesses across the borough are already letting AI handle their calls around the clock, turning what used to be missed opportunities into booked appointments.",
    about: [
      "Area code 212 serves Manhattan. It's one of the original 86 area codes from 1947, and for its first decades it covered every borough of New York City in one sweep, an entire metropolis running on a single prefix. That changed in 1984, when the outer boroughs peeled off into 718, and by 1992 even the Bronx had joined them, leaving 212 as Manhattan's alone.",
      "That narrower footprint didn't stay roomy for long. Wireless growth brought 917 online in 1992 as a citywide overlay, then 646 arrived in 1999 specifically for Manhattan, and 332 followed in 2017 once even 646 started running thin. Despite three separate overlays now sharing its ground, 212 hasn't lost its pull, it's still the digits people associate with Manhattan before any other, a holdover from the era before overlays existed at all.",
    ],
    coverage: [
      { city: "Financial District", county: "Manhattan", zips: "10004 - 10007", businesses: "~14,200" },
      { city: "Midtown", county: "Manhattan", zips: "10016 - 10022", businesses: "~26,800" },
      { city: "Upper East Side", county: "Manhattan", zips: "10021 - 10028", businesses: "~11,400" },
      { city: "Upper West Side", county: "Manhattan", zips: "10023 - 10025", businesses: "~9,600" },
      { city: "Greenwich Village", county: "Manhattan", zips: "10011 - 10014", businesses: "~10,300" },
      { city: "Chelsea", county: "Manhattan", zips: "10001 - 10011", businesses: "~9,900" },
      { city: "Harlem", county: "Manhattan", zips: "10026 - 10039", businesses: "~7,100" },
      { city: "Tribeca", county: "Manhattan", zips: "10007 - 10013", businesses: "~5,800" },
    ],
    coverageNote:
      "This covers Manhattan's densest commercial corridors. 212's full footprint runs the length of the island, plus small pockets on Roosevelt Island and Marble Hill that route through Manhattan's interchange.",
    spamStats: {
      reports: "2,140 total",
      flaggedPrefixes: "212-244, 212-590",
      trend: "Top 15% of safe codes",
    },
    answerRates: [
      { label: "Verified Local 212 Business Line", pct: 86 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 53 },
      { label: "Out-of-State / Unverified Number", pct: 18 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 4 },
    ],
    sampleNumbers: ["(212) 244-6087", "(212) 590-8213", "(212) 371-9542", "(212) 826-4917"],
    whyIntro:
      "A 212 number still opens doors that 646 or 332 quietly can't, decades of association with Manhattan's oldest institutions gives it a weight newer overlays haven't earned, even though every one of them technically works the same on a call.",
    whyAnswerRates: [
      { label: "Local 212 Number", pct: 88 },
      { label: "Toll-Free 212-Area Number", pct: 26 },
      { label: "Out-of-State Number", pct: 17 },
      { label: "Unknown / VoIP", pct: 4 },
    ],
    surrounding: [
      { code: "303", region: "Denver, CO" },
      { code: "939", region: "San Juan, PR" },
      { code: "315", region: "Syracuse, NY" },
      { code: "218", region: "Duluth, MN" },
    ],
    faqs: [
      { q: "Where is the 212 area code located geographically?", a: "Manhattan, New York City, including the Financial District, Midtown, the Upper East and West Sides, Chelsea, Greenwich Village, Tribeca, and Harlem." },
      { q: "What time zone is the 212 area code in?", a: "Eastern Time (ET)." },
      { q: "Can I get a specific, memorable 212 vanity number?", a: "Available inventory is limited, but you can search current openings and reserve a memorable pattern if one happens to be free during setup." },
      { q: "Do I need a physical office in Manhattan to use a 212 number?", a: "No. Everything runs through cloud-based AI calling, meaning your actual workspace can be anywhere while the number ringing in reads as pure Manhattan." },
      { q: "Can I have multiple 212 numbers for different marketing campaigns?", a: "Yes, though given how limited 212 inventory is, some businesses mix in 646 or 332 numbers for secondary campaigns while keeping 212 as their primary line." },
      { q: "How does the Callacy AI receptionist sound to callers?", a: "Composed and conversational, more like an experienced front-desk professional than a scripted voice system." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it links to your calendar directly and handles booking, rescheduling, and confirmations while the caller's still on the phone." },
    ],
  },
  "312": {
    region: "Downtown Chicago, Illinois",
    timeZone: "Central Time (CT)",
    majorCities: "Chicago Loop, River North, Streeterville",
    overlayCode: "Overlay for area code 872",
    numberPool: "1,000+ numbers ready",
    established: "1947",
    seoTitle: "312 Area Code | Chicago's Original Downtown Number",
    seoDescription:
      "312 numbers are limited downtown. Reserve yours now, connect an AI receptionist, and never miss a Chicago customer call again. Free 14-day trial.",
    canonicalSlug: "area-code-312-chicago-il",
    heroTitle: "Get a Chicago, IL 312 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 312 serves downtown Chicago, covering the Loop, River North, and Streeterville. Route your calls through an AI receptionist on a local 312 line, and it handles the ringing phone, keeps the calendar filling up, and separates the serious leads from the rest while your team focuses on the actual work.",
    trialCtaLabel: "Start 14-Day Free Trial →",
    finalCtaLabel: "Book a 15-min call →",
    finalCtaTitle: "Chicago's Loop Runs at Full Speed. Your Phone Line Should Keep Up.",
    finalCtaDescription:
      "Downtown businesses are already letting AI take their calls around the clock, so nothing gets lost between a ringing phone and a booked appointment.",
    about: [
      "Area code 312 serves the heart of downtown Chicago. It's one of the original 86 area codes from 1947 and was the very first ever assigned to Illinois, covering the whole state before anyone imagined dozens of codes would eventually be needed.",
      "Chicago's population growth forced a split in 1996, when 773 took over everywhere outside the central business core, leaving 312 as a tight enclave wrapped around the Loop. Even that smaller footprint filled up fast, so in 2009 an overlay called 872 arrived to cover both 312 and 773 at once. What's stayed constant through all of it is what 312 signals: a business planted right in Chicago's commercial and financial center, not the wider metro, the middle of it.",
    ],
    coverage: [
      { city: "The Loop", county: "Cook", zips: "60601 – 60607", businesses: "~19,600" },
      { city: "Gold Coast", county: "Cook", zips: "60610", businesses: "~4,900" },
      { city: "Streeterville", county: "Cook", zips: "60611", businesses: "~5,700" },
      { city: "River North", county: "Cook", zips: "60654", businesses: "~8,200" },
      { city: "West Loop", county: "Cook", zips: "60661", businesses: "~6,300" },
      { city: "South Loop", county: "Cook", zips: "60605", businesses: "~4,100" },
      { city: "Near North Side", county: "Cook", zips: "60610 – 60611", businesses: "~7,400" },
    ],
    coverageNote:
      "This covers 312's core commercial neighborhoods. The whole footprint sits inside a compact stretch of Cook County, bounded roughly by North Avenue, Western Avenue, and 35th Street, with Lake Michigan as its eastern edge.",
    spamStats: {
      reports: "1,780 total",
      flaggedPrefixes: "312-217, 312-460",
      trend: "Top 20% of safe codes",
    },
    spamIntro:
      "Our diagnostic reports check active threat filters, STIR/SHAKEN registries, and spam complaint data reported by carriers operating across Chicagoland, kept current instead of checked once and left alone.",
    spamFix:
      "312's downtown reputation makes it a target for spoofers looking to borrow instant credibility, which unfortunately drags real Loop businesses into the same automatic suspicion carriers apply to unverified VoIP traffic. Getting a local 312 line properly registered pulls it out of that default flagging almost entirely, and it's usually obvious within days how many more calls actually connect.",
    answerRates: [
      { label: "Verified Local 312 Business Line", pct: 85 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 52 },
      { label: "Out-of-State / Unverified Number", pct: 18 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 5 },
    ],
    sampleNumbers: ["(312) 217-6045", "(312) 460-8231", "(312) 356-9174", "(312) 821-5963"],
    stepsIntro:
      "Nothing to unbox, no site visit to schedule. Setup runs start to finish through the builder, no separate technician involved.",
    steps: [
      { label: "Grab a Number", title: "Grab a Number", desc: "Search for what's open in Chicago's 312 pool right now. A basic sequence works, or holds out for something distinctive if the timing allows." },
      { label: "Brief Your AI", title: "Brief Your AI", desc: "Cover what a first-day employee would need to know, offerings, pricing, hours, and the couple of things people always ask before they book." },
      { label: "Switch It On", title: "Switch It On", desc: "Once setup's saved, the line starts answering right away, no carrier approval pending, nothing to carry over from an old provider." },
      { label: "Let the Calls Convert", title: "Let the Calls Convert", desc: "Every call is transcribed and scored the moment it ends, then routed into your calendar or CRM automatically, sitting there ready before you've checked back in." },
    ],
    whyIntro:
      "A 312 number tells a caller you're planted in the Loop itself, not somewhere out in the suburbs, and that distinction still matters to plenty of clients who equate it with an established downtown presence.",
    whyAnswerRates: [
      { label: "Local 312 Number", pct: 86 },
      { label: "Toll-Free 312-Area Number", pct: 24 },
      { label: "Out-of-State Number", pct: 15 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "857", region: "Boston, MA" },
      { code: "617", region: "Boston, MA" },
      { code: "785", region: "Topeka, KS" },
      { code: "415", region: "San Francisco, CA" },
    ],
    faqs: [
      { q: "Where is the 312 area code located geographically?", a: "Downtown Chicago, covering the Loop, Gold Coast, Streeterville, River North, West Loop, and South Loop, all within Cook County." },
      { q: "What time zone is the 312 area code in?", a: "Central Time (CT), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 312 vanity number?", a: "Yes, browse current openings and reserve a memorable or sequential pattern as part of setup." },
      { q: "Do I need a physical office in Chicago to use a 312 number?", a: "No. AI-powered cloud calling handles everything, so your team works from wherever suits you, and the number itself is still the one that lands in a Chicago caller's phone." },
      { q: "Can I have multiple 312 numbers for different marketing campaigns?", a: "Yes, set up a distinct number per campaign and track each one separately to see what's actually driving calls." },
      { q: "How does the Callacy AI receptionist sound to callers?", a: "Professional and easygoing, closer to a seasoned front-desk person than a scripted phone system." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it hooks into your calendar and takes care of booking, shifting, or confirming appointments right there in the middle of the call." },
    ],
  },
  "213": {
    region: "Downtown Los Angeles, California",
    timeZone: "Pacific Time (PT)",
    majorCities: "Downtown LA, Koreatown, Chinatown",
    overlayCode: "Overlay partners: 323 & 738",
    numberPool: "800+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 213 Business Number | AI Answering for Los Angeles, CA",
    seoDescription:
      "Get a local 213 Downtown LA business number answered 24/7 by AI. Capture leads, book appointments, and build instant local credibility. Start free.",
    canonicalSlug: "area-code-213-los-angeles-ca",
    heroTitle: "Get a Los Angeles, CA 213 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 213 covers the historic core of Los Angeles, from Downtown and the Financial District through Koreatown and Chinatown. Put an AI receptionist behind a local 213 line and it fields the calls, keeps your calendar moving, and sorts the leads that matter from everything else, no matter the hour.",
    trialCtaLabel: "Start 14-Day Free Trial →",
    finalCtaLabel: "Book a 15-min call →",
    finalCtaTitle: "Downtown LA Never Really Stops. Neither Should Your Phone Line.",
    finalCtaDescription:
      "Businesses across the city are already letting AI handle their calls day and night, turning what used to be missed opportunities into booked appointments.",
    about: [
      "Area code 213 serves the historic heart of Los Angeles. It's one of the original 86 area codes from 1947, and back then it stretched across the entire Southern California coast, San Diego included, long before anyone imagined the region would eventually need over a dozen separate codes.",
      "A string of splits chipped away at it over the decades: Orange County and San Diego broke off in 1951, the San Fernando Valley followed in 1984, and West LA split away in 1991. By 1998, a new code, 323, took over the ring of neighborhoods surrounding what remained. Then in 2017, regulators reversed course on separation entirely, merging 213 and 323 into a shared overlay, and a third code, 738, joined that same complex in 2024. Three area codes now answer to the exact same downtown LA footprint, though 213 remains the one carrying the deepest cultural weight, practically shorthand for the city in film and music for generations.",
    ],
    coverage: [
      { city: "Downtown LA / Historic Core", county: "Los Angeles", zips: "90012 – 90014", businesses: "~16,300" },
      { city: "Koreatown", county: "Los Angeles", zips: "90005 – 90006", businesses: "~9,800" },
      { city: "Westlake", county: "Los Angeles", zips: "90057", businesses: "~6,100" },
      { city: "Chinatown", county: "Los Angeles", zips: "90012", businesses: "~2,900" },
      { city: "Little Tokyo", county: "Los Angeles", zips: "90012", businesses: "~1,800" },
      { city: "South Park", county: "Los Angeles", zips: "90015", businesses: "~4,600" },
      { city: "Arts District", county: "Los Angeles", zips: "90013", businesses: "~3,200" },
      { city: "Huntington Park", county: "Los Angeles", zips: "90255", businesses: "~3,700" },
    ],
    coverageNote:
      "This covers 213's densest neighborhoods within a roughly 17-square-mile stretch of central LA. The footprint also extends into several southeast Los Angeles County cities, including Bell, Vernon, and Montebello.",
    spamStats: {
      reports: "2,310 total",
      flaggedPrefixes: "213-228, 213-514",
      trend: "Top 15% of safe codes",
    },
    spamIntro:
      "Our diagnostic reports monitor active threat filters, STIR/SHAKEN registries, and spam complaint data reported by carriers across Los Angeles County, refreshed continuously rather than checked once and set aside.",
    spamFix:
      "213's near-mythical status in pop culture makes it a favorite target for spoofers, which means genuine downtown LA businesses sometimes get caught in the same default suspicion carriers apply to unverified VoIP traffic. A registered, verified local 213 line escapes most of that filtering, and the change in how often calls actually connect tends to show up within the first week or two.",
    answerRates: [
      { label: "Verified Local 213 Business Line", pct: 86 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 53 },
      { label: "Out-of-State / Unverified Number", pct: 18 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 4 },
    ],
    sampleNumbers: ["(213) 228-6194", "(213) 514-8027", "(213) 361-9542", "(213) 807-5926"],
    stepsIntro:
      "No hardware to set up, no on-site technician needed. Everything happens through the builder, beginning to end.",
    steps: [
      { label: "Lock In a Number", title: "Lock In a Number", desc: "Look through what's currently open in the tight 213 pool. Inventory here is scarcer than most, so take what fits your budget and branding, or wait it out if you've got the time." },
      { label: "Load In Your Business Details", title: "Load In Your Business Details", desc: "Cover the same ground you'd walk a new employee through, what you do, what it costs, when you're open, and the handful of things people ask before committing." },
      { label: "Bring the Line Live", title: "Bring the Line Live", desc: "Save your configuration and the number starts answering right away, no carrier sign-off, nothing left over from a previous setup." },
      { label: "Turn Calls Into Bookings", title: "Turn Calls Into Bookings", desc: "Every call gets transcribed and scored as soon as it ends, then dropped into your calendar or CRM automatically, ready whenever you check." },
    ],
    whyIntro:
      "Few numbers carry as much built-in identity as 213, decades of film, music, and downtown business history have made it a kind of shorthand for Los Angeles itself, something the newer 323 and 738 overlays simply haven't accumulated yet.",
    whyAnswerRates: [
      { label: "Local 213 Number", pct: 87 },
      { label: "Toll-Free 213-Area Number", pct: 25 },
      { label: "Out-of-State Number", pct: 16 },
      { label: "Unknown / VoIP", pct: 4 },
    ],
    surrounding: [
      { code: "312", region: "Chicago, IL" },
      { code: "507", region: "Rochester, MN" },
      { code: "303", region: "Denver, CO" },
      { code: "939", region: "San Juan, PR" },
    ],
    faqs: [
      { q: "Where is the 213 area code located geographically?", a: "Downtown Los Angeles and its immediate neighborhoods, including Koreatown, Westlake, Chinatown, Little Tokyo, and the Arts District, plus a handful of southeast LA County cities like Huntington Park and Bell." },
      { q: "What time zone is the 213 area code in?", a: "Pacific Time (PT), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 213 vanity number?", a: "Availability is tight given how compact the territory is, but you can search current openings and grab a memorable pattern if one happens to be free." },
      { q: "Do I need a physical office in Los Angeles to use a 213 number?", a: "No. Everything runs through cloud-based AI calling, so you can be based wherever works for you while the number itself still reads as downtown LA." },
      { q: "Can I have multiple 213 numbers for different marketing campaigns?", a: "Yes, though 213's pool is tight enough that plenty of businesses lean on 323 or 738 for overflow campaigns and save 213 for their main line." },
      { q: "How does the Callacy AI receptionist sound to callers?", a: "Smooth and personable, the kind of tone you'd expect from someone who's genuinely good at their job, not a script being read aloud." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it plugs into your calendar and handles booking, moving, or confirming appointments mid-call." },
    ],
  },
  "305": {
    region: "Miami-Dade County & the Florida Keys",
    timeZone: "Eastern Time (ET)",
    majorCities: "Miami, Miami Beach, Coral Gables",
    overlayCode: "Overlay partners: 786 & 645",
    numberPool: "1,100+ numbers ready",
    established: "1947",
    seoTitle: "Miami 305 Number + AI Receptionist | Callacy",
    seoDescription:
      "Get a 305 number and an AI receptionist that never misses a call, day or night. Setup takes under 2 minutes. Start your free trial.",
    canonicalSlug: "area-code-305-miami-fl",
    heroTitle: "Get a Miami, FL 305 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 305 covers Miami-Dade County and the Florida Keys, from Miami Beach through Coral Gables and Hialeah. Put an AI receptionist on a local 305 line and it takes the calls, keeps your booking calendar moving, and flags the leads worth chasing, day or night, without anyone glued to the phone.",
    trialCtaLabel: "Start 14-Day Free Trial →",
    finalCtaLabel: "Book a 15-min call →",
    finalCtaTitle: "Miami Runs Late. Make Sure Your Phone Line Does Too.",
    finalCtaDescription:
      "South Florida businesses are already handing their calls to AI, picking up leads at 2 a.m. that a voicemail box would have lost for good.",
    about: [
      "Area code 305 serves Miami-Dade County and the Florida Keys. It was Florida's very first area code, one of the original 86 from 1947, and it held that title alone, the only code the entire state needed, for its first six years on the books.",
      "Growth eventually forced it to give ground. Fort Lauderdale and Broward County split off in 1995, narrowing 305 to Miami-Dade and the Keys, and by 1998 even that territory needed help, so 786 joined as an overlay. A third code, 645, followed in 2023 once demand outpaced even two codes combined. Through all of it, 305 has held onto something the newer overlays haven't matched, it's become a genuine local shorthand, the number South Florida claims as its own in music, sports, and everyday conversation.",
    ],
    coverage: [
      { city: "Miami", county: "Miami-Dade", zips: "33101 – 33199", businesses: "~38,400" },
      { city: "Miami Beach", county: "Miami-Dade", zips: "33139 – 33141", businesses: "~9,700" },
      { city: "Coral Gables", county: "Miami-Dade", zips: "33134 – 33146", businesses: "~6,200" },
      { city: "Hialeah", county: "Miami-Dade", zips: "33010 – 33018", businesses: "~11,300" },
      { city: "Homestead", county: "Miami-Dade", zips: "33030 – 33035", businesses: "~4,100" },
      { city: "Kendall", county: "Miami-Dade", zips: "33156 – 33183", businesses: "~7,600" },
      { city: "Key Largo", county: "Monroe", zips: "33037", businesses: "~1,400" },
      { city: "Key West", county: "Monroe", zips: "33040", businesses: "~2,200" },
    ],
    coverageNote:
      "This covers 305's largest population centers. The full footprint spans all of Miami-Dade County and stretches south through Monroe County into the Florida Keys.",
    spamStats: {
      reports: "1,960 total",
      flaggedPrefixes: "305-224, 305-467",
      trend: "Top 20% of safe codes",
    },
    spamIntro:
      "Our diagnostic reports monitor active threat filters, STIR/SHAKEN registries, and spam complaint data reported by carriers across South Florida, refreshed continuously rather than checked once and set aside.",
    spamFix:
      "305's fame cuts both ways, its recognizability makes it an appealing target for spoofers, and that puts genuine Miami businesses in the same default suspicion bucket carriers apply to unverified VoIP traffic. A verified, registered local 305 line largely sidesteps that filtering, and the improvement in answer rates tends to show up within the first couple of weeks.",
    answerRates: [
      { label: "Verified Local 305 Business Line", pct: 85 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 52 },
      { label: "Out-of-State / Unverified Number", pct: 17 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 5 },
    ],
    sampleNumbers: ["(305) 224-6083", "(305) 467-8215", "(305) 371-9546", "(305) 812-5937"],
    stepsIntro:
      "No hardware to unpack, no technician showing up at your office. Setup runs entirely through the builder from start to finish.",
    steps: [
      { label: "Pick a Number", title: "Pick a Number", desc: "Look through what's live in the 305 pool right now. A basic sequence is easy enough to grab, or wait a bit if you want something more distinctive." },
      { label: "Set Up Your AI", title: "Set Up Your AI", desc: "Cover the same ground you'd walk a new hire through, what you offer, pricing, hours, and the questions that come up before people decide to book." },
      { label: "Go Live", title: "Go Live", desc: "Once you confirm setup, the line starts answering immediately, no carrier approval pending, nothing carried over from an old provider." },
      { label: "Convert the Calls", title: "Convert the Calls", desc: "Every call gets transcribed and scored right as it ends, then dropped into your calendar or CRM automatically, sorted and waiting for you." },
    ],
    whyIntro:
      "A 305 number carries something 786 and 645 simply can't replicate, generations of local identity baked into music, sports, and everyday Miami culture, the kind of recognition that tells a customer this business has genuine roots in the city.",
    whyAnswerRates: [
      { label: "Local 305 Number", pct: 87 },
      { label: "Toll-Free 305-Area Number", pct: 25 },
      { label: "Out-of-State Number", pct: 16 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "212", region: "New York, NY" },
      { code: "218", region: "Duluth, MN" },
      { code: "415", region: "San Francisco, CA" },
      { code: "507", region: "Rochester, MN" },
    ],
    faqs: [
      { q: "Where is the 305 area code located geographically?", a: "Miami-Dade County and the Florida Keys, covering Miami, Miami Beach, Coral Gables, Hialeah, Homestead, Kendall, Key Largo, and Key West." },
      { q: "What time zone is the 305 area code in?", a: "Eastern Time (ET), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 305 vanity number?", a: "Yes, browse what's currently open and reserve a memorable or sequential pattern during setup." },
      { q: "Do I need a physical office in Miami to use a 305 number?", a: "No. It's all handled through cloud-based AI calling, which means you can be located wherever makes sense for you, while the number itself still reads as Miami on a caller's screen." },
      { q: "Can I have multiple 305 numbers for different marketing campaigns?", a: "Yes, keep a distinct number behind each campaign and track them on their own so you can pinpoint exactly which one's bringing in calls." },
      { q: "How does the Callacy AI receptionist sound to callers?", a: "Warm and confident, closer to talking with an experienced receptionist than working through an automated system." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it links up with your calendar and takes care of booking, rescheduling, or confirming appointments mid-call." },
    ],
  },
  "404": {
    region: "Metro Atlanta, Georgia",
    timeZone: "Eastern Time (ET)",
    majorCities: "Atlanta, Sandy Springs, Decatur",
    overlayCode: "Overlay partners: 678, 470 & 943",
    numberPool: "1,200+ numbers ready",
    established: "1947",
    seoTitle: "Area Code 404 | Atlanta Business Phone Numbers",
    seoDescription:
      "Claim a local 404 number for your Atlanta business. AI answers every call, books appointments, and qualifies leads, 24/7. No setup fees.",
    canonicalSlug: "area-code-404-atlanta-ga",
    heroTitle: "Get an Atlanta, GA 404 Area Code Number. Let AI Run Your Front Desk",
    heroSubtitle:
      "Area code 404 covers core Atlanta, inside the I-285 perimeter, reaching Midtown, Buckhead, Decatur, and Sandy Springs. Set an AI receptionist behind a local 404 line, and it fields the calls, keeps appointments booking themselves, and separates real opportunities from the rest, whether the office is open or closed for the night.",
    trialCtaLabel: "Start 14-Day Free Trial →",
    finalCtaLabel: "Book a 15-min call →",
    finalCtaTitle: "Atlanta Traffic Might Slow You Down. Your Phone Line Doesn't Have To.",
    finalCtaDescription:
      "Metro Atlanta businesses are already letting AI take their calls day and night, catching leads that a voicemail box would otherwise lose.",
    about: [
      "Area code 404 serves core Atlanta and the neighborhoods inside the I-285 perimeter. It was Georgia's first and only area code from 1947, and for its first several years it covered the whole state without any competition.",
      "The state's growth chipped away at that single-code arrangement over time: the southern and central regions split off into 912 in 1954, and Atlanta's own suburbs broke away into 770 in 1995, narrowing 404 down to the urban core. Even that trimmed footprint didn't last long, 678 arrived as an overlay in 1998 covering both 404 and 770, then 470 joined in 2001, and 943 rounded things out in 2022. Four codes now answer to the same combined Atlanta metro territory, though a 404 number still reads as the one tied to the city's actual core rather than its ring of suburbs.",
    ],
    coverage: [
      { city: "Downtown/Midtown Atlanta", county: "Fulton", zips: "30303 – 30309", businesses: "~24,600" },
      { city: "Buckhead", county: "Fulton", zips: "30305 – 30326", businesses: "~9,100" },
      { city: "Sandy Springs", county: "Fulton", zips: "30328", businesses: "~6,700" },
      { city: "Decatur", county: "DeKalb", zips: "30030", businesses: "~4,300" },
      { city: "East Point", county: "Fulton", zips: "30344", businesses: "~2,900" },
      { city: "Tucker", county: "DeKalb", zips: "30084", businesses: "~3,100" },
      { city: "College Park", county: "Fulton", zips: "30337", businesses: "~2,200" },
    ],
    coverageNote:
      "This covers 404's densest neighborhoods, largely inside the I-285 perimeter across Fulton and DeKalb counties. The full combined footprint with its overlays reaches much further into metro Atlanta.",
    spamStats: {
      reports: "1,860 total",
      flaggedPrefixes: "404-219, 404-473",
      trend: "Top 20% of safe codes",
    },
    spamIntro:
      "Our diagnostic reports scan active threat filters, STIR/SHAKEN registries, and spam complaint data reported by carriers across metro Atlanta, refreshed continuously rather than checked once and set aside.",
    spamFix:
      "404's decades of recognition make it a frequent target for spoofers, and genuine Atlanta businesses end up in the same default bucket of suspicion reserved for unverified VoIP traffic. Getting a local 404 line properly registered clears most of that automatically, and the shift in answer rates is usually obvious within the first week or two.",
    answerRates: [
      { label: "Verified Local 404 Business Line", pct: 85 },
      { label: "Toll-Free 1-800 / 888 Trunk", pct: 52 },
      { label: "Out-of-State / Unverified Number", pct: 17 },
      { label: "Unknown Caller ID / Shared VoIP", pct: 5 },
    ],
    sampleNumbers: ["(404) 219-6058", "(404) 473-8214", "(404) 361-9527", "(404) 806-5943"],
    stepsIntro:
      "Nothing to install, no site visit required. Setup happens entirely within the builder, one sitting from start to finish.",
    steps: [
      { label: "Grab a Number", title: "Grab a Number", desc: "Take a look at what's live in the 404 pool. A basic sequence gets the job done, or hold out briefly for something more distinctive." },
      { label: "Set Up Your AI", title: "Set Up Your AI", desc: "Cover what a new employee would need on day one, services, pricing, hours, and the questions that tend to come up before someone books." },
      { label: "Bring It Live", title: "Bring It Live", desc: "Once configuration is saved, the number starts answering right away, no carrier sign-off pending, nothing left over from a prior setup." },
      { label: "Let Calls Convert", title: "Let Calls Convert", desc: "Every call gets transcribed and scored as it wraps, then routed automatically into your calendar or CRM, sorted and waiting." },
    ],
    whyIntro:
      "A 404 number still signals something the newer overlays haven't caught up to, decades of association with Atlanta's actual urban core rather than its suburbs, a distinction plenty of clients notice without realizing why.",
    whyAnswerRates: [
      { label: "Local 404 Number", pct: 86 },
      { label: "Toll-Free 404-Area Number", pct: 24 },
      { label: "Out-of-State Number", pct: 15 },
      { label: "Unknown / VoIP", pct: 5 },
    ],
    surrounding: [
      { code: "617", region: "Boston, MA" },
      { code: "303", region: "Denver, CO" },
      { code: "203", region: "Bridgeport, CT" },
      { code: "857", region: "Boston, MA" },
    ],
    faqs: [
      { q: "Where is the 404 area code located geographically?", a: "Core Atlanta inside the I-285 perimeter, covering Downtown, Midtown, Buckhead, Sandy Springs, Decatur, East Point, Tucker, and College Park." },
      { q: "What time zone is the 404 area code in?", a: "Eastern Time (ET), including Daylight Saving Time adjustments." },
      { q: "Can I get a specific, memorable 404 vanity number?", a: "Yes, search what's currently available and reserve a memorable or sequential pattern during setup." },
      { q: "Do I need a physical office in Atlanta to use a 404 number?", a: "No. Everything runs on cloud-based AI calling, so your team can sit anywhere, and the number itself is still what an Atlanta caller sees ringing through." },
      { q: "Can I have multiple 404 numbers for different marketing campaigns?", a: "Yes, run a separate line per campaign and check each one's performance on its own to spot what's actually working." },
      { q: "How does the Callacy AI receptionist sound to callers?", a: "Friendly and composed, more like an experienced front-desk hire than an automated system reading a script." },
      { q: "Can the AI receptionist schedule appointments on my calendar?", a: "Yes, it links directly to your calendar and handles booking, moving, or confirming appointments while the call is happening." },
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
    coverageNote: detail.coverageNote,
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
    spamIntro: detail.spamIntro,
    spamFix: detail.spamFix,
    answerRates: detail.answerRates,
    whyIntro: detail.whyIntro,
    whyAnswerRates: detail.whyAnswerRates,
    sampleNumbers: detail.sampleNumbers,
    stepsIntro: detail.stepsIntro,
    steps: detail.steps,
    finalCtaTitle: detail.finalCtaTitle,
    finalCtaDescription: detail.finalCtaDescription,
  };
}

export const ALL_AREA_CODES = Object.keys(BASE);

// Landing-page path for a code. Flagship codes with a canonicalSlug route to
// their slugged URL (e.g. /area-code/315-syracuse-ny); all others use the code.
export function getAreaCodePath(code: string): string {
  const slug = DETAILS[code]?.canonicalSlug;
  return slug ? `/area-code/${slug.replace(/^area-code-/, "")}` : `/area-code/${code}`;
}
