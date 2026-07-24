import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import { getAreaCodePath } from "@/data/areaCodes";
import {
  ArrowUpRight,
  MapPin,
  Stethoscope,
  Scale,
  Building2,
  Home,
  Scissors,
  DollarSign,
  ShoppingCart,
  Search,
  Sparkles,
  PhoneCall,
  Languages,
  ShieldCheck,
  Clock,
  Calendar,
  Plug,
  BarChart3,
  Mic,
  Star,
  Brain,
  CalendarCheck,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

const areaCodes: { code: string; city: string; available: string; slug?: string }[] = [
  { code: "315", city: "Syracuse, NY", available: "1,300+ numbers available", slug: "/area-code/315-syracuse-ny" },
  { code: "939", city: "San Juan, PR", available: "1,000+ numbers available", slug: "/area-code/939-san-juan-pr" },
  { code: "303", city: "Denver, CO", available: "900 numbers available" },
  { code: "203", city: "Bridgeport, CT", available: "1,100+ numbers available", slug: "/area-code/203-bridgeport-ct" },
  { code: "218", city: "Duluth, MN", available: "1,300+ numbers available", slug: "/area-code/218-duluth-mn" },
  { code: "415", city: "San Francisco, CA", available: "1,100 numbers available" },
  { code: "785", city: "Topeka, KS", available: "1,200+ numbers available", slug: "/area-code/785-topeka-ks" },
  { code: "507", city: "Rochester, MN", available: "1,100+ numbers available", slug: "/area-code/507-rochester-mn" },
  { code: "740", city: "Newark, OH", available: "1,400+ numbers available", slug: "/area-code/740-southeastern-oh" },
  { code: "618", city: "Belleville, IL", available: "1,300+ numbers available", slug: "/area-code/618-southern-il" },
  { code: "989", city: "Saginaw, MI", available: "1,200+ numbers available", slug: "/area-code/989-Saginaw-MI" },
  { code: "216", city: "Cleveland, OH", available: "1,000+ numbers available", slug: "/area-code/216-cleveland-oh" },
  { code: "567", city: "Toledo, OH", available: "1,100+ numbers available", slug: "/area-code/567-toledo-oh" },
  { code: "617", city: "Boston, MA", available: "1,200 numbers available" },
  { code: "857", city: "Boston, MA", available: "1,500 numbers available" },
  { code: "212", city: "New York, NY", available: "Fewer than 500 numbers available" },
  { code: "312", city: "Chicago, IL", available: "900 numbers available" },
  { code: "213", city: "Los Angeles, CA", available: "700 numbers available" },
  { code: "305", city: "Miami, FL", available: "900 numbers available" },
  { code: "404", city: "Atlanta, GA", available: "600 numbers available" },
  { code: "202", city: "Washington, DC", available: "500 numbers available" },
  { code: "214", city: "Dallas, TX", available: "800 numbers available" },
  { code: "713", city: "Houston, TX", available: "700 numbers available" },
  { code: "215", city: "Philadelphia, PA", available: "700 numbers available" },
  { code: "206", city: "Seattle, WA", available: "1,000 numbers available" },
  { code: "702", city: "Las Vegas, NV", available: "800 numbers available" },
  { code: "310", city: "Los Angeles (Westside), CA", available: "600 numbers available" },
  { code: "718", city: "New York (Outer Boroughs), NY", available: "1,300 numbers available" },
  { code: "408", city: "San Jose, CA", available: "700 numbers available" },
  { code: "615", city: "Nashville, TN", available: "900 numbers available" },
  { code: "504", city: "New Orleans, LA", available: "500 numbers available" },
];

const states = [
  { name: "Alabama", count: 4 }, { name: "Alaska", count: 1 }, { name: "Arizona", count: 5 },
  { name: "Arkansas", count: 3 }, { name: "California", count: 34 }, { name: "Colorado", count: 5 },
  { name: "Connecticut", count: 4 }, { name: "Delaware", count: 1 }, { name: "Florida", count: 18 },
  { name: "Georgia", count: 9 }, { name: "Hawaii", count: 1 }, { name: "Idaho", count: 1 },
  { name: "Illinois", count: 13 }, { name: "Indiana", count: 5 }, { name: "Iowa", count: 3 },
  { name: "Kansas", count: 2 }, { name: "Kentucky", count: 4 }, { name: "Louisiana", count: 5 },
  { name: "Maine", count: 1 }, { name: "Maryland", count: 4 }, { name: "Massachusetts", count: 6 },
  { name: "Michigan", count: 10 }, { name: "Minnesota", count: 5 }, { name: "Mississippi", count: 2 },
  { name: "Missouri", count: 7 }, { name: "Montana", count: 1 }, { name: "Nebraska", count: 2 },
  { name: "Nevada", count: 2 }, { name: "New Hampshire", count: 1 }, { name: "New Jersey", count: 9 },
  { name: "New Mexico", count: 1 }, { name: "New York", count: 16 }, { name: "North Carolina", count: 9 },
  { name: "North Dakota", count: 1 }, { name: "Ohio", count: 11 }, { name: "Oklahoma", count: 4 },
  { name: "Oregon", count: 4 }, { name: "Pennsylvania", count: 10 }, { name: "Rhode Island", count: 1 },
  { name: "South Carolina", count: 4 }, { name: "South Dakota", count: 1 }, { name: "Tennessee", count: 7 },
  { name: "Texas", count: 27 }, { name: "Utah", count: 2 }, { name: "Vermont", count: 1 },
  { name: "Virginia", count: 7 }, { name: "Washington", count: 6 }, { name: "West Virginia", count: 1 },
  { name: "Wisconsin", count: 5 }, { name: "Wyoming", count: 1 }, { name: "Washington DC", count: 1 },
];

const stateGroups = Object.entries(
  states.reduce<Record<string, typeof states>>((acc, s) => {
    const letter = s.name[0].toUpperCase();
    (acc[letter] ||= []).push(s);
    return acc;
  }, {})
)
  .map(([letter, list]) => [letter, [...list].sort((a, b) => a.name.localeCompare(b.name))] as const)
  .sort(([a], [b]) => a.localeCompare(b));

const industries = [
  { icon: Stethoscope, color: "from-sky-500 to-blue-600", title: "Dental Practices", desc: "Never miss a new-patient call. Callacy books cleanings and answers insurance questions 24/7." },
  { icon: Scale, color: "from-indigo-500 to-violet-600", title: "Law Firms", desc: "Intake 24/7 in English and Spanish. Callacy qualifies leads before your paralegals even start." },
  { icon: Building2, color: "from-teal-500 to-emerald-600", title: "Medical Offices", desc: "HIPAA-compliant. Callacy schedules, reminds, and transfers urgent calls to the on-call line." },
  { icon: Home, color: "from-amber-500 to-orange-600", title: "Real Estate", desc: "Capture every after-hours showing request. Callacy collects address, budget, and timeline instantly." },
  { icon: PhoneCall, color: "from-red-500 to-rose-600", title: "Home Services", desc: "Plumbers, HVAC, electricians — Callacy dispatches emergencies and quotes routine jobs while you work." },
  { icon: Scissors, color: "from-pink-500 to-fuchsia-600", title: "Salons & Spas", desc: "Book, reschedule, and upsell add-ons. Callacy keeps the chair full even when the phones don't stop." },
  { icon: DollarSign, color: "from-emerald-500 to-green-600", title: "Financial Services", desc: "Qualify advisory leads and route compliance-sensitive calls to the right licensed team member." },
  { icon: ShoppingCart, color: "from-purple-500 to-indigo-600", title: "E-commerce Stores", desc: "Handle order questions, shipping updates, and return requests automatically — 24/7 conversion." },
];

const steps = [
  {
    n: "01",
    icon: PhoneCall,
    title: "Answers Every Incoming Call",
    desc: "The moment a patient calls, Callacy is there. No delays, no missed connections. Every caller gets a consistent, professional greeting tailored to your clinic.",
    iconBg: "from-blue-500 to-indigo-600",
    card: "bg-blue-50/70 dark:bg-blue-500/[0.06] border-blue-100 dark:border-blue-500/15",
    label: "text-blue-600 dark:text-blue-400",
    watermark: "text-blue-500/10 dark:text-blue-400/[0.07]",
  },
  {
    n: "02",
    icon: Brain,
    title: "Understands and Responds Intelligently",
    desc: "Callacy listens to what the patient needs and responds with accurate, relevant information. It can answer common questions, collect patient details, or walk the caller through the booking process.",
    iconBg: "from-purple-500 to-fuchsia-600",
    card: "bg-purple-50/70 dark:bg-purple-500/[0.06] border-purple-100 dark:border-purple-500/15",
    label: "text-purple-600 dark:text-purple-400",
    watermark: "text-purple-500/10 dark:text-purple-400/[0.07]",
  },
  {
    n: "03",
    icon: CalendarCheck,
    title: "Books, Routes, or Resolves Instantly",
    desc: "Based on the call, Callacy books the appointment, escalates to a staff member, or resolves the query on the spot without any manual involvement from your team.",
    iconBg: "from-emerald-500 to-teal-600",
    card: "bg-emerald-50/70 dark:bg-emerald-500/[0.06] border-emerald-100 dark:border-emerald-500/15",
    label: "text-emerald-600 dark:text-emerald-400",
    watermark: "text-emerald-500/10 dark:text-emerald-400/[0.07]",
  },
];

const builtFor = [
  { icon: ShieldCheck, title: "HIPAA Compliant", desc: "BAA included on every paid plan. SOC 2 Type II. We never train AI on your patient or customer data — full stop." },
  { icon: Languages, title: "50+ Languages", desc: "Spanish, Mandarin, Vietnamese, French, Tagalog. Callacy switches mid-call the moment the caller does." },
  { icon: Clock, title: "24/7 AI Receptionist", desc: "Answers at 3am with the same warmth as 3pm. No missed leads, no voicemails gathering dust, no overflow queues." },
];

const platformTabs = {
  "AI & Calls": [
    { title: "24/7 AI Receptionist", desc: "Callacy answers every call in under a second with warmth, context, and your script." },
    { title: "Instant Human Handoff", desc: "One keyword transfers the call to your team with full caller context attached." },
    { title: "50+ Languages", desc: "Spanish, Mandarin, French, Tagalog and more — switch mid-call seamlessly." },
    { title: "Call Recording", desc: "Every call recorded, searchable, and stored encrypted. Download anytime for review." },
    { title: "Voicemail Transcription", desc: "AI-summarized transcripts land in your inbox seconds after the caller hangs up." },
    { title: "Smart Call Routing", desc: "Rules by time, keyword, caller ID, or urgency — route the right call to the right person." },
  ],
  "Scheduling": [
    { title: "Calendar Sync", desc: "Two-way sync with Google, Outlook, and your booking system. No double-bookings." },
    { title: "Automated Reminders", desc: "SMS and email reminders cut no-shows before they cost you a slot." },
    { title: "Reschedule & Cancel", desc: "Callers move appointments by voice — Callacy updates your calendar instantly." },
    { title: "Waitlist Fill", desc: "Cancellations auto-offer the open slot to your next waitlisted customer." },
    { title: "Buffer & Travel Time", desc: "Respect prep, travel, and break windows so your day actually works." },
    { title: "Multi-Location Booking", desc: "Route bookings to the right branch, room, or staff member automatically." },
  ],
  "Integrations": [
    { title: "CRM Sync", desc: "Push every call, lead, and outcome into Salesforce, HubSpot, or your CRM in real time." },
    { title: "Zapier & Webhooks", desc: "Connect 5,000+ apps. Trigger any workflow the moment a call ends." },
    { title: "Helpdesk Tools", desc: "Create and update Zendesk and Intercom tickets straight from the conversation." },
    { title: "Payments", desc: "Take deposits and payments over the phone with Stripe and QuickBooks." },
    { title: "Messaging", desc: "Follow up by SMS, WhatsApp, or email automatically after the call." },
    { title: "API Access", desc: "Build anything with a documented REST API and developer-first webhooks." },
  ],
  "Analytics": [
    { title: "Call Dashboard", desc: "Volume, peak hours, resolution rate, and missed-call recovery at a glance." },
    { title: "Lead Attribution", desc: "See which area codes and campaigns drive your highest-value calls." },
    { title: "Sentiment Analysis", desc: "Spot frustrated callers and recurring issues before they become churn." },
    { title: "Conversion Tracking", desc: "Tie booked appointments and closed jobs back to the calls that started them." },
    { title: "Custom Reports", desc: "Schedule weekly summaries to your inbox or export raw data anytime." },
    { title: "Team Performance", desc: "Compare handoff outcomes and response times across your staff." },
  ],
} as const;

const tabIcons = {
  "AI & Calls": Mic,
  "Scheduling": Calendar,
  "Integrations": Plug,
  "Analytics": BarChart3,
} as const;

const testimonials = [
  { quote: "We stopped losing new patients to voicemail. Callacy books three cleanings a week we would've missed.", name: "Dr. Priya Sharma", role: "Sharma Family Dental · Dental" },
  { quote: "Intake used to start at 9am. Now it starts when the call comes in — 2am, Sundays, and even on holidays.", name: "Marcus Ellington", role: "Ellington Injury Law · Legal" },
  { quote: "We run 14 HVAC trucks. Callacy dispatches emergencies without waking our on-call manager. Game changer.", name: "Jessie Pham", role: "Pham Air & Heat · Home Services" },
];

const integrations = [
  "Salesforce", "HubSpot", "Slack", "Microsoft", "Google", "Zendesk", "Acorn", "Zapier",
  "Calendly", "Intercom", "Stripe", "Mailchimp", "Shopify", "QuickBooks", "Asana", "Notion",
];

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function availabilityClasses(available: string) {
  const count = parseInt(available.replace(/[^0-9]/g, ""), 10);
  const isLow = /fewer/i.test(available) || count <= 500;
  const isMedium = !isLow && count < 1000;
  return {
    badge: isLow
      ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
      : isMedium
      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
      : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    dot: isLow ? "bg-rose-500" : isMedium ? "bg-amber-500" : "bg-emerald-500",
    bar: isLow ? "from-rose-500 to-rose-400" : isMedium ? "from-amber-500 to-amber-400" : "from-emerald-500 to-teal-400",
    pct: isLow ? 18 : Math.min(95, Math.round((count / 1500) * 100)),
    label: isLow ? "Limited" : isMedium ? "Good availability" : "High availability",
  };
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export default function AreaCodePage() {
  const [activeTab, setActiveTab] = useState<keyof typeof platformTabs>("AI & Calls");

  useSEO({
    title: "Local AI Phone Numbers by Area Code | Callacy",
    description:
      "Get a local AI-answered number in any US or Canadian area code. Callacy answers 24/7, books appointments, and routes urgent calls — live in under 60 seconds.",
    canonical: "https://callacy.com/area-code",
  });

  return (
    <>
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />

      <main className="bg-white dark:bg-black text-black dark:text-white">
        {/* ===================== HERO ===================== */}
        <section className="relative overflow-hidden border-b border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-black">
          {/* layered background */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.6] dark:opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(120,120,135,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,120,135,0.12) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,rgba(229,9,20,0.16),transparent_60%)]" />
          <div className="pointer-events-none absolute -top-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-red-600/20 blur-[130px] animate-pulse" />
          <div className="pointer-events-none absolute top-20 left-1/3 h-72 w-72 rounded-full bg-rose-500/10 blur-[120px]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                    Callacy 2.0
                  </span>
                  <SectionTag>Area Code Directory</SectionTag>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.04]">
                  Get a Local AI Answered{" "}
                  <span className="bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
                    Number
                  </span>{" "}
                  In Any Area Code
                </h1>
                <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
                  Answered 24/7 by Callacy. Available in 300+ area codes across the US and Canada — live on your line in under 60 seconds.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <div className="group flex items-center gap-2 rounded-full border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-2.5 w-full sm:w-80 focus-within:border-red-500/50 focus-within:ring-2 focus-within:ring-red-500/20 transition-all">
                    <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="Search by area code or city…"
                      className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                    />
                  </div>
                  <a
                    href="https://app.callacy.com/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-700 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-transform hover:scale-105 active:scale-95"
                  >
                    Claim a Number →
                  </a>
                </div>

                {/* trust stats */}
                <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                  {[
                    { value: "300+", label: "Area codes" },
                    { value: "<1s", label: "Avg. answer time" },
                    { value: "50+", label: "Languages" },
                    { value: "24/7", label: "Always on" },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="text-2xl font-extrabold bg-gradient-to-br from-red-500 to-rose-600 bg-clip-text text-transparent">
                        {s.value}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right — live call visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 }}
                className="relative hidden lg:block"
              >
                <div className="pointer-events-none absolute inset-0 -m-8 rounded-[2.5rem] bg-gradient-to-br from-red-600/20 to-rose-500/5 blur-2xl" />

                {/* main call card */}
                <div className="relative rounded-3xl border border-gray-200 dark:border-white/10 bg-white/90 dark:bg-white/[0.04] backdrop-blur-xl p-6 shadow-2xl shadow-red-500/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      Live call · 00:12
                    </div>
                    
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-red-600 to-rose-500 flex items-center justify-center text-white">
                      <Mic className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Callacy AI Receptionist</div>
                      
                    </div>
                  </div>

                  {/* transcript bubbles */}
                  <div className="mt-5 space-y-2.5">
                    <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-gray-100 dark:bg-white/5 px-3.5 py-2 text-[13px] text-gray-700 dark:text-gray-300">
                      "Hi! Thanks for calling. How can I help today?"
                    </div>
                    <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-red-600 to-rose-600 px-3.5 py-2 text-[13px] text-white">
                      "I need to book an appointment for tomorrow."
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-gray-100 dark:bg-white/5 px-3.5 py-2 text-[13px] text-gray-700 dark:text-gray-300">
                      "Done — 10:30 AM is booked. I've sent a confirmation text. ✅"
                    </div>
                  </div>

                  {/* waveform */}
                  <div className="mt-5 flex items-end justify-center gap-1 h-8">
                    {[6, 12, 20, 28, 16, 24, 10, 30, 18, 8, 22, 14].map((h, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-gradient-to-t from-red-600 to-rose-400"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                </div>

                {/* floating mini area-code chip */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -left-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d0d14] px-4 py-3 shadow-xl"
                >
                  <div className="text-xs text-gray-400">+1</div>
                  <div className="text-2xl font-extrabold leading-none">415</div>
                </motion.div>

                {/* floating booked chip */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-5 -right-4 flex items-center gap-2 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0d0d14] px-4 py-3 shadow-xl"
                >
                  <span className="w-7 h-7 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold leading-none">Appointment booked</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">No human needed</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===================== AREA CODE CARDS ===================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex justify-center mb-4">
              <SectionTag>Most Requested</SectionTag>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              The Area Codes Callacy Customers{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">Launch In First</span>
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              The metros where small businesses lose the most calls to voicemail. Each feeds a dedicated hub with local carriers, population data, and industry context.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {areaCodes.map((area, i) => {
              const c = availabilityClasses(area.available);
              return (
                <motion.div
                  key={area.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 4) * 0.05 }}
                >
                  <Link href={area.slug ?? getAreaCodePath(area.code)} className="block">
                  <article className="group relative cursor-pointer rounded-[1.4rem] p-[1.5px] bg-gradient-to-br from-gray-200/80 to-gray-100/40 dark:from-white/10 dark:to-white/[0.02] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-red-500/10 hover:from-red-500/60 hover:to-rose-500/20">
                    <div className="relative h-full overflow-hidden rounded-[1.3rem] bg-white dark:bg-[#0b0b11] p-6">
                      {/* ambient glow + grid */}
                      <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-red-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 dark:opacity-0"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 1px 1px, rgba(229,9,20,0.08) 1px, transparent 0)",
                          backgroundSize: "16px 16px",
                        }}
                      />

                      {/* top */}
                      <div className="relative flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-500/70">
                            +1 · Area Code
                          </span>
                          <div className="mt-1 text-[2.9rem] font-extrabold tracking-tighter leading-none bg-gradient-to-br from-gray-900 to-gray-500 dark:from-white dark:to-white/50 bg-clip-text text-transparent">
                            {area.code}
                          </div>
                        </div>
                        <div className="flex-shrink-0 w-9 h-9 rounded-xl border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-gradient-to-br group-hover:from-red-600 group-hover:to-rose-500 group-hover:text-white group-hover:border-transparent group-hover:rotate-12 transition-all duration-300">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>

                      {/* city */}
                      <div className="relative mt-4 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <h3 className="text-[15px] font-semibold">{area.city}</h3>
                      </div>

                      {/* capacity */}
                      <div className="relative mt-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 dark:text-gray-400">
                            <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                            {c.label}
                          </span>
                          <span className="text-[11px] tabular-nums text-gray-400">{area.available.replace(" numbers available", "")}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-white/[0.06] overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
                            style={{ width: `${c.pct}%` }}
                          />
                        </div>
                      </div>

                      {/* hover claim footer */}
                      <div className="relative mt-5 flex items-center justify-between border-t border-gray-100 dark:border-white/5 pt-3 text-[13px] font-semibold text-red-600 dark:text-red-400 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        Claim {area.code}
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </article>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ===================== BROWSE BY STATE ===================== */}
        <section className="bg-gray-50 dark:bg-white/[0.02] border-y border-gray-100 dark:border-white/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Browse By <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">State Or Province</span></h2>
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Click a state to see its area codes, population reach, and the industries Callacy is busiest in there.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 sm:p-10">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-12 gap-y-10 items-start">
                {stateGroups.map(([letter, list]) => (
                  <div key={letter}>
                    <div className="text-blue-600 dark:text-blue-400 font-bold text-base mb-1">
                      {letter}
                    </div>
                    <div>
                      {list.map((s) => (
                        <a
                          key={s.name}
                          href="#"
                          className="group flex items-center justify-between border-b border-gray-100 dark:border-white/5 py-2.5 text-sm"
                        >
                          <span className="text-gray-800 dark:text-gray-200 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                            {s.name}
                          </span>
                          <span className="tabular-nums text-gray-400 dark:text-gray-500 group-hover:text-red-500 transition-colors">
                            {s.count}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== INDUSTRIES ===================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex justify-center mb-4">
              <SectionTag>By Industry</SectionTag>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Area Codes Tuned For Your{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">Kind Of Business</span>
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Callacy ships with vertical templates — greetings, intake questions, and integrations — pre-configured for the way your industry actually runs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-500/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`absolute -top-16 -right-16 w-32 h-32 rounded-full bg-gradient-to-br ${ind.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity`} />
                <div className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${ind.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <ind.icon className="w-5 h-5" />
                </div>
                <h3 className="relative mt-4 text-base font-bold group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  {ind.title}
                </h3>
                <p className="relative mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== 3 STEPS ===================== */}
        <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-white/[0.02] dark:to-black py-24 border-y border-gray-100 dark:border-white/10">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="flex justify-center mb-4">
                <SectionTag>Getting Started</SectionTag>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Up and Running In{" "}
                <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">3 Steps</span>
              </h2>
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Most teams go from "what's a Callacy?" to a live AI receptionist answering calls during lunch — the same day.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((step) => (
                <div
                  key={step.n}
                  className={`group relative overflow-hidden rounded-3xl border ${step.card} p-8 text-center hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300`}
                >
                  <span className={`pointer-events-none absolute -bottom-6 right-2 text-[7rem] font-black leading-none ${step.watermark} select-none`}>
                    {step.n}
                  </span>

                  <div className="relative flex justify-center">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.iconBg} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className="w-7 h-7" />
                    </div>
                  </div>

                  <div className={`relative mt-4 text-[11px] font-bold uppercase tracking-[0.2em] ${step.label}`}>
                    Step {step.n}
                  </div>

                  <h3 className="relative mt-2 text-xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="relative mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== BUILT FOR ===================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex justify-center mb-4">
              <SectionTag>Why Callacy</SectionTag>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Built For Businesses That Answer Every Call
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {builtFor.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7 hover:border-red-500/40 hover:shadow-lg hover:shadow-red-500/5 transition-all"
              >
                <div className="w-11 h-11 rounded-xl border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-700 dark:text-gray-300 group-hover:bg-gradient-to-br group-hover:from-red-600 group-hover:to-rose-500 group-hover:text-white group-hover:border-transparent transition-all">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== PLATFORM TABS ===================== */}
        <section className="bg-gray-50 dark:bg-white/[0.02] border-y border-gray-100 dark:border-white/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="flex justify-center mb-4">
                <SectionTag>The Platform</SectionTag>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything You Need In One Place</h2>
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                Callacy replaces a legacy phone system, an answering service, a scheduler, and half of your CRM workflows. All in one tab.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-10">
              <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-1">
                {(Object.keys(platformTabs) as Array<keyof typeof platformTabs>).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                      activeTab === tab
                        ? "bg-gradient-to-r from-red-600 to-rose-500 text-white shadow"
                        : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {platformTabs[activeTab].map((feat) => {
                const TabIcon = tabIcons[activeTab];
                return (
                  <div
                    key={feat.title}
                    className="group rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 hover:border-red-500/40 hover:shadow-lg hover:shadow-red-500/5 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 group-hover:bg-gradient-to-br group-hover:from-red-600 group-hover:to-rose-500 group-hover:text-white transition-all">
                      <TabIcon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold">{feat.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ===================== TESTIMONIALS ===================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex justify-center mb-4">
              <SectionTag>Social Proof</SectionTag>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Trusted By Thousands Of Local Businesses
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7"
              >
                <div className="flex gap-0.5 text-amber-400 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-red-600 to-rose-500 text-white flex items-center justify-center text-xs font-bold">
                    {t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== INTEGRATIONS ===================== */}
        <section className="border-t border-gray-100 dark:border-white/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl sm:text-4xl font-bold tracking-tight mb-12">
              Integrates With The Tools You Already Use
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {integrations.map((name) => (
                <div
                  key={name}
                  className="flex items-center justify-center rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] py-6 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:border-red-500/40 hover:text-black dark:hover:text-white transition-all"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== CTA ===================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 to-rose-800 px-8 py-16 text-center text-white shadow-xl shadow-red-500/20">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(255,255,255,0.15),transparent_70%)]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur-sm mb-5">
                <Sparkles className="w-4 h-4" />
                Live in under 60 seconds
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Claim Your Local Number Today</h2>
              <p className="text-white/85 text-lg max-w-xl mx-auto mb-8">
                Pick an area code, customize your AI receptionist, and never send a caller to voicemail again.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://app.callacy.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                >
                  Start Free Trial →
                </a>
                <a
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-[15px] font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  Talk to Sales
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </>
  );
}
