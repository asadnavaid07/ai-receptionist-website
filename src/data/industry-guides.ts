import {
  Wrench, Droplets, Wind, Zap, Home, Lock, Car, CarFront, CircleDot,
  Stethoscope, Smile, Hospital, Bone, Footprints, Activity, PawPrint,
  Scale, Building2, GraduationCap, Shield, UtensilsCrossed, Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Per-industry guide pages (/guides/:slug).
 *
 * Content is intentionally qualitative — job "values" are descriptors, not
 * invented dollar figures — so it can ship without fact-checking. Swap in real
 * figures/claims per industry when you have them.
 */

export const slugifyIndustry = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Raw = {
  name: string;        // plural display name, e.g. "Carpenters"
  singular: string;    // e.g. "carpenter" — used in prose
  icon: LucideIcon;
  category: string;    // matches the /guide grouping
  productHref: string; // existing /industries/* page
  tagline: string;     // hero sub-headline
  environment: string;
  physical: string;
  noise: string;
  safety: string;
  emergencyTypes: string[];
  peakSeasons: string[];
  competitive: string;
  jobs: { name: string; value: string }[]; // value = qualitative descriptor
};

export type IndustryGuide = Raw & {
  slug: string;
  guides: { category: string; question: string }[];
  problems: { problem: string; detail: string; solution: string }[];
  whyBullets: string[];
};

const RAW: Raw[] = [
  {
    name: "Tradies", singular: "tradie", icon: Wrench, category: "Trades & Services",
    productHref: "/industries/tradies",
    tagline: "General trade businesses juggling jobs, quotes, and callbacks. Learn how AI phone answering captures every lead while you're on the tools.",
    environment: "On site or between jobs, hands full", physical: "Operating tools and equipment — can't stop mid-task",
    noise: "High — machinery and worksites", safety: "Elevated — equipment needs full attention",
    emergencyTypes: ["Urgent repair callout", "Same-day job request", "Site access issue"],
    peakSeasons: ["Spring/summer build season", "End-of-financial-year rush"],
    competitive: "Fast response wins the job — the first tradie to answer usually gets it",
    jobs: [
      { name: "Callout job", value: "High value" },
      { name: "Scheduled work", value: "Recurring" },
      { name: "Maintenance contract", value: "Ongoing client" },
    ],
  },
  {
    name: "Plumbers", singular: "plumber", icon: Droplets, category: "Trades & Services",
    productHref: "/industries/plumbing",
    tagline: "Emergency calls, job booking, and technician dispatch. See how AI answering books jobs while you're under a sink.",
    environment: "Under sinks, in crawl spaces, on rooftops", physical: "Hands wet or occupied — can't reach a phone",
    noise: "High — running water, tools, machinery", safety: "Elevated — confined spaces and water risk",
    emergencyTypes: ["Burst pipe / flooding", "No hot water", "Blocked drain overflow"],
    peakSeasons: ["Winter freeze season", "Storm and flood periods"],
    competitive: "Plumbing emergencies go to whoever answers first — voicemail loses the job",
    jobs: [
      { name: "Emergency callout", value: "High value" },
      { name: "Fixture install", value: "One-off job" },
      { name: "Maintenance plan", value: "Recurring" },
    ],
  },
  {
    name: "HVAC Companies", singular: "HVAC technician", icon: Wind, category: "Trades & Services",
    productHref: "/industries/hvac",
    tagline: "Service scheduling, emergency dispatch, and seasonal tune-ups. See how AI keeps the schedule full year-round.",
    environment: "On rooftops, in plant rooms, in ceilings", physical: "In gear, hands occupied on units",
    noise: "High — equipment and airflow", safety: "Elevated — heights and electrical work",
    emergencyTypes: ["No heating in winter", "No cooling in a heatwave", "System failure"],
    peakSeasons: ["Peak summer cooling demand", "First cold snap of winter"],
    competitive: "In extreme weather, callers ring down the list until someone picks up",
    jobs: [
      { name: "Emergency repair", value: "High value" },
      { name: "System install", value: "Large job" },
      { name: "Seasonal tune-up", value: "Recurring" },
    ],
  },
  {
    name: "Electricians", singular: "electrician", icon: Zap, category: "Trades & Services",
    productHref: "/industries/electrician",
    tagline: "Service requests, estimates, and job scheduling. See how AI answering captures every enquiry between jobs.",
    environment: "In roof spaces, at switchboards, on ladders", physical: "Hands on live work — can't break focus",
    noise: "Moderate to high on site", safety: "High — electrical hazards demand full attention",
    emergencyTypes: ["Power outage", "Electrical fault or sparking", "Safety hazard"],
    peakSeasons: ["Storm season faults", "Renovation and build periods"],
    competitive: "Safety calls are urgent — the first electrician to answer wins the work",
    jobs: [
      { name: "Fault callout", value: "High value" },
      { name: "Installation", value: "One-off job" },
      { name: "Compliance/testing", value: "Recurring" },
    ],
  },
  {
    name: "Roofers", singular: "roofer", icon: Home, category: "Trades & Services",
    productHref: "/industries/roofing",
    tagline: "Inspection requests, quote follow-ups, and storm response. See how AI captures every lead after a storm.",
    environment: "On rooftops, up ladders", physical: "At height — can't answer a phone safely",
    noise: "High — tools and wind", safety: "High — working at height",
    emergencyTypes: ["Storm damage / leak", "Emergency tarp / make-safe", "Fallen debris"],
    peakSeasons: ["Storm and wet season", "Pre-winter inspections"],
    competitive: "After a storm, the phone rings off the hook — missed calls go to a competitor",
    jobs: [
      { name: "Storm repair", value: "High value" },
      { name: "Roof replacement", value: "Large job" },
      { name: "Inspection", value: "Lead generator" },
    ],
  },
  {
    name: "Locksmiths", singular: "locksmith", icon: Lock, category: "Trades & Services",
    productHref: "/industries/locksmith",
    tagline: "Emergency lockout response, key duplication, and coverage. See how AI captures urgent calls day and night.",
    environment: "Mobile, on callouts", physical: "Hands on locks and tools mid-job",
    noise: "Moderate", safety: "Moderate — roadside and mobile work",
    emergencyTypes: ["Lockout", "Break-in / re-key", "Lost keys"],
    peakSeasons: ["Late nights and weekends", "Holiday travel periods"],
    competitive: "Lockouts are now-or-never — callers dial the next locksmith in seconds",
    jobs: [
      { name: "Emergency lockout", value: "High value" },
      { name: "Re-key / install", value: "One-off job" },
      { name: "Commercial contract", value: "Ongoing client" },
    ],
  },
  {
    name: "Auto Repair Shops", singular: "auto repair shop", icon: Car, category: "Automotive",
    productHref: "/industries/automotive",
    tagline: "Service booking, maintenance reminders, and parts inquiries. See how AI keeps the bays booked.",
    environment: "In the workshop, under vehicles", physical: "Hands greasy, mid-repair",
    noise: "High — power tools and machinery", safety: "Moderate — lifts and equipment",
    emergencyTypes: ["Breakdown tow-in", "Won't-start callout", "Urgent safety repair"],
    peakSeasons: ["Pre-holiday road-trip checks", "Seasonal changeovers"],
    competitive: "Drivers call several shops for a quote — the one that answers books the job",
    jobs: [
      { name: "Major repair", value: "High value" },
      { name: "Scheduled service", value: "Recurring" },
      { name: "Diagnostics", value: "Lead generator" },
    ],
  },
  {
    name: "Mechanic Shops", singular: "mechanic", icon: Wrench, category: "Automotive",
    productHref: "/industries/mechanic-shop",
    tagline: "Independent shops handling bookings while under the hood. See how AI answers while you work.",
    environment: "In the bay, under the hood", physical: "Hands on the job, tools in use",
    noise: "High — workshop equipment", safety: "Moderate — lifts and machinery",
    emergencyTypes: ["Breakdown", "Warning light / drivability issue", "Pre-purchase inspection"],
    peakSeasons: ["Road-trip seasons", "Registration/inspection deadlines"],
    competitive: "A booked-out voicemail sends the customer to the next shop on the list",
    jobs: [
      { name: "Repair job", value: "High value" },
      { name: "Logbook service", value: "Recurring" },
      { name: "Inspection", value: "Lead generator" },
    ],
  },
  {
    name: "Car Dealerships", singular: "dealership", icon: CarFront, category: "Automotive",
    productHref: "/industries/car-dealership",
    tagline: "Sales inquiries, test drives, and service department calls. See how AI routes every caller to the right team.",
    environment: "On the lot and showroom floor", physical: "With customers — can't always take calls",
    noise: "Moderate", safety: "Low",
    emergencyTypes: ["Hot sales enquiry", "Service booking", "Finance/paperwork query"],
    peakSeasons: ["End-of-plate/model-year sales", "Tax-time buying"],
    competitive: "A buyer who can't reach sales simply calls the next dealership",
    jobs: [
      { name: "Vehicle sale", value: "High value" },
      { name: "Service booking", value: "Recurring" },
      { name: "Finance enquiry", value: "Lead generator" },
    ],
  },
  {
    name: "Tire Shops", singular: "tire shop", icon: CircleDot, category: "Automotive",
    productHref: "/industries/tire-shop-owner",
    tagline: "Fitting appointments, stock questions, and walk-in overflow. See how AI answers when the bays are full.",
    environment: "In the workshop fitting tires", physical: "Hands on equipment, mid-fit",
    noise: "High — impact tools and machinery", safety: "Moderate",
    emergencyTypes: ["Flat / blowout", "Urgent fitment", "Stock availability check"],
    peakSeasons: ["Seasonal tire changeovers", "Pre-holiday travel"],
    competitive: "Flat-tire callers need help now and will ring the next shop immediately",
    jobs: [
      { name: "Fitment job", value: "Recurring" },
      { name: "Full set + alignment", value: "High value" },
      { name: "Puncture repair", value: "Quick win" },
    ],
  },
  {
    name: "Car Washes", singular: "car wash", icon: Droplets, category: "Automotive",
    productHref: "/industries/car-wash",
    tagline: "Booking, package questions, and membership enquiries. See how AI handles enquiries while the line moves.",
    environment: "On the wash line with customers", physical: "Hands-on with vehicles and equipment",
    noise: "High — equipment and blowers", safety: "Low to moderate",
    emergencyTypes: ["Booking / availability", "Membership question", "Detailing enquiry"],
    peakSeasons: ["Weekends and fine weather", "Pre-holiday detailing"],
    competitive: "Convenience-driven callers won't wait on hold — they drive to the next one",
    jobs: [
      { name: "Detailing package", value: "High value" },
      { name: "Membership signup", value: "Recurring" },
      { name: "Standard wash", value: "Quick win" },
    ],
  },
  {
    name: "Healthcare Practices", singular: "practice", icon: Stethoscope, category: "Medical & Wellness",
    productHref: "/industries/healthcare",
    tagline: "Patient scheduling, intake triage, and prescription refills. See how AI keeps the front desk clear.",
    environment: "Front desk under call volume", physical: "Staff with patients in the room",
    noise: "Low to moderate", safety: "Low",
    emergencyTypes: ["Urgent appointment request", "Prescription refill", "Results follow-up"],
    peakSeasons: ["Cold and flu season", "Monday morning call surge"],
    competitive: "Patients who can't get through book with another practice that answers",
    jobs: [
      { name: "New patient", value: "High value" },
      { name: "Recurring appointment", value: "Recurring" },
      { name: "Follow-up", value: "Ongoing care" },
    ],
  },
  {
    name: "Dental Clinics", singular: "dental clinic", icon: Smile, category: "Medical & Wellness",
    productHref: "/industries/dental",
    tagline: "New patient scheduling, reminders, and insurance questions. See how AI books chairs and fills cancellations.",
    environment: "Reception between patients", physical: "Clinicians chair-side, can't take calls",
    noise: "Low to moderate", safety: "Low",
    emergencyTypes: ["Dental pain / emergency", "Broken tooth / crown", "New patient booking"],
    peakSeasons: ["Start-of-year benefit reset", "End-of-year benefit use"],
    competitive: "A patient in pain calls the next clinic if reception doesn't pick up",
    jobs: [
      { name: "New patient", value: "High value" },
      { name: "Recall / checkup", value: "Recurring" },
      { name: "Treatment plan", value: "Ongoing client" },
    ],
  },
  {
    name: "Medical Clinics", singular: "clinic", icon: Hospital, category: "Medical & Wellness",
    productHref: "/industries/medical-clinic",
    tagline: "Appointment booking, triage, and after-hours patient access. See how AI covers every call, day and night.",
    environment: "Busy front desk and phones", physical: "Staff attending to patients",
    noise: "Low to moderate", safety: "Low",
    emergencyTypes: ["Urgent care request", "Booking / reschedule", "After-hours query"],
    peakSeasons: ["Flu and cold season", "Post-weekend surge"],
    competitive: "Long hold times push patients to book elsewhere",
    jobs: [
      { name: "New patient", value: "High value" },
      { name: "Repeat appointment", value: "Recurring" },
      { name: "Care plan", value: "Ongoing care" },
    ],
  },
  {
    name: "Chiropractors", singular: "chiropractor", icon: Bone, category: "Medical & Wellness",
    productHref: "/industries/chiropractor",
    tagline: "Adjustment bookings, rebooking, and new patient intake. See how AI keeps the schedule full.",
    environment: "In treatment rooms with patients", physical: "Hands-on adjustments in session",
    noise: "Low", safety: "Low",
    emergencyTypes: ["Acute pain booking", "New patient enquiry", "Reschedule"],
    peakSeasons: ["New-year wellness push", "Post-injury periods"],
    competitive: "Pain-driven callers book with whoever can see them soonest",
    jobs: [
      { name: "New patient", value: "High value" },
      { name: "Treatment plan", value: "Recurring" },
      { name: "Maintenance visit", value: "Ongoing client" },
    ],
  },
  {
    name: "Podiatrists", singular: "podiatrist", icon: Footprints, category: "Medical & Wellness",
    productHref: "/industries/podiatrist",
    tagline: "Consultation booking, referrals, and follow-up scheduling. See how AI handles intake around appointments.",
    environment: "In consult rooms with patients", physical: "Hands-on care in session",
    noise: "Low", safety: "Low",
    emergencyTypes: ["Acute foot pain", "Referral booking", "Follow-up"],
    peakSeasons: ["Running/sport seasons", "Post-holiday activity spikes"],
    competitive: "Referred patients book with the first clinic that answers",
    jobs: [
      { name: "New consultation", value: "High value" },
      { name: "Treatment series", value: "Recurring" },
      { name: "Review visit", value: "Ongoing care" },
    ],
  },
  {
    name: "Physiotherapists", singular: "physiotherapist", icon: Activity, category: "Medical & Wellness",
    productHref: "/industries/physiotherapist",
    tagline: "Session booking, rehab plans, and cancellation backfill. See how AI keeps the diary full.",
    environment: "In the clinic with clients", physical: "Hands-on treatment in session",
    noise: "Low to moderate", safety: "Low",
    emergencyTypes: ["Acute injury booking", "New client enquiry", "Reschedule / cancellation"],
    peakSeasons: ["Sport and fitness seasons", "Post-surgery rehab periods"],
    competitive: "Injured clients want the earliest slot — voicemail loses them",
    jobs: [
      { name: "New client", value: "High value" },
      { name: "Rehab program", value: "Recurring" },
      { name: "Review session", value: "Ongoing care" },
    ],
  },
  {
    name: "Vets", singular: "veterinary clinic", icon: PawPrint, category: "Medical & Wellness",
    productHref: "/industries/vet",
    tagline: "Appointment booking, urgent triage, and clinic enquiries. See how AI covers every anxious caller.",
    environment: "In consult and treatment rooms", physical: "Hands-on with animals in care",
    noise: "Moderate — animals and clinic activity", safety: "Moderate",
    emergencyTypes: ["Pet emergency", "Sick animal booking", "Medication / advice"],
    peakSeasons: ["Warm-weather tick/flea season", "Holiday boarding periods"],
    competitive: "Worried pet owners call clinic after clinic until one answers",
    jobs: [
      { name: "Emergency visit", value: "High value" },
      { name: "Wellness appointment", value: "Recurring" },
      { name: "Ongoing treatment", value: "Ongoing care" },
    ],
  },
  {
    name: "Law Firms", singular: "law firm", icon: Scale, category: "Professional Services",
    productHref: "/industries/law-firm",
    tagline: "Client intake, consultation scheduling, and case updates. See how AI captures every intake call.",
    environment: "In meetings and court", physical: "With clients — often unavailable",
    noise: "Low", safety: "Low",
    emergencyTypes: ["New matter intake", "Urgent client call", "Consultation booking"],
    peakSeasons: ["Post-incident spikes", "Deadline-driven periods"],
    competitive: "A prospect who reaches voicemail calls the next firm on the list",
    jobs: [
      { name: "New matter", value: "High value" },
      { name: "Consultation", value: "Lead generator" },
      { name: "Ongoing case", value: "Ongoing client" },
    ],
  },
  {
    name: "Real Estate Agents", singular: "agent", icon: Building2, category: "Professional Services",
    productHref: "/industries/real-estate",
    tagline: "Lead qualification, showings, and property inquiries. See how AI captures every buyer and seller lead.",
    environment: "At inspections and showings", physical: "With clients on the move",
    noise: "Low to moderate", safety: "Low",
    emergencyTypes: ["Hot buyer enquiry", "Inspection booking", "Seller / appraisal request"],
    peakSeasons: ["Spring selling season", "End-of-year moving rush"],
    competitive: "Buyers move fast — a missed call is a missed offer",
    jobs: [
      { name: "Listing / sale", value: "High value" },
      { name: "Buyer enquiry", value: "Lead generator" },
      { name: "Rental / management", value: "Recurring" },
    ],
  },
  {
    name: "Schools & Colleges", singular: "school", icon: GraduationCap, category: "Professional Services",
    productHref: "/industries/education",
    tagline: "Enrollment inquiries, class scheduling, and communications. See how AI handles the front-office call load.",
    environment: "Busy front office", physical: "Staff attending students and visitors",
    noise: "Moderate", safety: "Low",
    emergencyTypes: ["Enrollment enquiry", "Absence / scheduling", "Parent query"],
    peakSeasons: ["Enrollment and back-to-school periods", "Exam and results times"],
    competitive: "Prospective families judge responsiveness from the first call",
    jobs: [
      { name: "New enrollment", value: "High value" },
      { name: "Course booking", value: "Recurring" },
      { name: "General enquiry", value: "Ongoing" },
    ],
  },
  {
    name: "Insurance Agencies", singular: "agency", icon: Shield, category: "Professional Services",
    productHref: "/industries/insurance",
    tagline: "Policy inquiries, claims routing, and lead follow-ups. See how AI captures every quote request.",
    environment: "At desks and in meetings", physical: "On calls and paperwork",
    noise: "Low", safety: "Low",
    emergencyTypes: ["New quote request", "Claim lodgement", "Policy change"],
    peakSeasons: ["Renewal periods", "Post-event claim surges"],
    competitive: "Quote shoppers buy from whoever calls back first",
    jobs: [
      { name: "New policy", value: "High value" },
      { name: "Renewal", value: "Recurring" },
      { name: "Claim assist", value: "Ongoing client" },
    ],
  },
  {
    name: "Restaurants", singular: "restaurant", icon: UtensilsCrossed, category: "Hospitality & Personal Care",
    productHref: "/industries/restaurants",
    tagline: "Reservations, menu inquiries, and waitlist handling. See how AI answers during the dinner rush.",
    environment: "On the floor during service", physical: "Staff serving — can't stop for the phone",
    noise: "High — busy dining room", safety: "Low",
    emergencyTypes: ["Reservation request", "Large booking / event", "Takeaway order"],
    peakSeasons: ["Holiday and event seasons", "Weekend dinner service"],
    competitive: "A caller who can't book simply chooses the restaurant that answers",
    jobs: [
      { name: "Group booking", value: "High value" },
      { name: "Table reservation", value: "Recurring" },
      { name: "Takeaway order", value: "Quick win" },
    ],
  },
  {
    name: "Salons & Spas", singular: "salon", icon: Sparkles, category: "Hospitality & Personal Care",
    productHref: "/industries/salon-and-spa",
    tagline: "Appointment booking, availability, and rebooking calls. See how AI books chairs while you work.",
    environment: "With clients in the chair", physical: "Hands-on service — can't break away",
    noise: "Moderate — dryers and salon activity", safety: "Low",
    emergencyTypes: ["Booking request", "Reschedule / cancellation", "Availability check"],
    peakSeasons: ["Wedding and event seasons", "Holiday party periods"],
    competitive: "Clients rebook with whoever can fit them in first",
    jobs: [
      { name: "Full service", value: "High value" },
      { name: "Regular appointment", value: "Recurring" },
      { name: "Add-on treatment", value: "Quick win" },
    ],
  },
];

// ── Shared, templated section builders ────────────────────────────────────────

function buildGuides(r: Raw): IndustryGuide["guides"] {
  return [
    { category: "Getting Started", question: `Why do I keep missing client calls when I'm busy on the job as a ${r.singular}?` },
    { category: "Getting Started", question: `How do other ${r.name.toLowerCase()} handle calls and bookings while they're working?` },
    { category: "Getting Started", question: `How much am I losing from missed and after-hours calls?` },
    { category: "Comparing Options", question: `Best answering service for ${r.name.toLowerCase()} so I never miss a call` },
    { category: "Comparing Options", question: `How can a ${r.singular} never miss a client call and still book jobs fast?` },
    { category: "Comparing Options", question: `AI receptionist vs human answering service for a ${r.singular} business` },
  ];
}

function buildProblems(r: Raw): IndustryGuide["problems"] {
  return [
    {
      problem: "Can't answer the phone while working",
      detail: `${r.name} are often hands-on and can't stop to take a call. Every missed call is a potential customer going to a competitor.`,
      solution: "Callacy answers every call professionally, captures the details, and books appointments — so you never lose a lead while working.",
    },
    {
      problem: "Missing after-hours calls",
      detail: "Customers call outside business hours and reach voicemail. Most won't leave a message — they'll call someone else.",
      solution: "Callacy provides 24/7 coverage, answering calls nights and weekends so you capture every opportunity.",
    },
    {
      problem: "Losing to faster-responding competitors",
      detail: r.competitive + ".",
      solution: "Callacy answers instantly and can book appointments directly, so you're always the first to respond.",
    },
  ];
}

function buildWhy(r: Raw): string[] {
  return [
    "Handle urgent calls 24/7 and route them based on priority",
    "Answer instantly so you win the race against competitors",
    `Capture ${r.singular}-specific details like job type, location, and timing`,
    `Answer common questions about your ${r.singular} services and pricing`,
  ];
}

function make(r: Raw): IndustryGuide {
  return {
    ...r,
    slug: slugifyIndustry(r.name),
    guides: buildGuides(r),
    problems: buildProblems(r),
    whyBullets: buildWhy(r),
  };
}

export const INDUSTRY_GUIDES: Record<string, IndustryGuide> = Object.fromEntries(
  RAW.map((r) => {
    const g = make(r);
    return [g.slug, g];
  }),
);

export const INDUSTRY_GUIDE_LIST: IndustryGuide[] = Object.values(INDUSTRY_GUIDES);

export function getIndustryGuide(slug: string): IndustryGuide | undefined {
  return INDUSTRY_GUIDES[slug];
}
