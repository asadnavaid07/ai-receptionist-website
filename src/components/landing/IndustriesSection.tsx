import { m } from "framer-motion";
import { Link } from "wouter";
import {
  Stethoscope,
  Building2,
  Landmark,
  GraduationCap,
  ShoppingCart,
  Scale,
  Plane,
  UtensilsCrossed,
  Car,
  Users,
  Globe,
  Wrench,
  Shield,
  Smile,
  Wind,
  Droplets,
  Zap,
  Home,
  Lock,
  Sparkles,
} from "lucide-react";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
}

const globalIndustries = [
  {
    name: "Healthcare",
    href: "/au/industries/healthcare",
    icon: Stethoscope,
    description:
      "Patient bookings, repeat scripts, after-hours triage, and intake that respects Medicare and the Australian Privacy Principles. Your reception team gets back to looking after the people standing in front of them.",
    color: "from-rose-500 to-rose-600",
  },
  {
    name: "Real Estate",
    href: "/au/industries/real-estate",
    icon: Building2,
    description:
      "Buyer inquiries qualified before they reach an agent. Open inspections booked at any hour. Property management calls are routed to the right person based on whether it's maintenance, leasing, or a bond question.",
    color: "from-amber-500 to-orange-500",
  },
  {
    name: "Financial Services",
    href: "/au/industries/financial-services",
    icon: Landmark,
    description:
      "Client onboarding, appointment booking with advisers, and intake that captures what compliance needs without making the caller feel like they're being interviewed. Sensitive details handled with care.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    name: "Legal",
    href: "/au/industries/legal",
    icon: Scale,
    description:
      "First-contact intake, conflict screening, and consultation booking. Callers get the case basics out of the way so when a partner picks up, the conversation goes straight to the point.",
    color: "from-red-500 to-red-600",
  },
  {
    name: "Education",
    href: "/au/industries/education",
    icon: GraduationCap,
    description:
      "Enrolment queries, term dates, fee questions, and parent communications. Calls are routed to the right department on the first ring instead of being passed around three times.",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    name: "E-commerce & Retail",
    href: "/au/industries/e-commerce",
    icon: ShoppingCart,
    description:
      "Order inquiries, returns and refunds, stock questions, and after-hours support that doesn't make customers wait until Monday. The phone never goes to voicemail again.",
    color: "from-purple-500 to-purple-600",
  },
  {
    name: "Hospitality & Travel",
    href: "/au/industries/hospital-travel",
    icon: Plane,
    description:
      "Reservations, booking changes, group inquiries, and itinerary questions. Even on the busiest Friday night, the phone gets answered before the third ring.",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    name: "Tradies",
    href: "/au/industries/tradies",
    icon: Wrench,
    description:
      "Plumbers, sparkies, builders, painters. Emergency callouts triaged, job booking handled on the spot, and quotes priced before the customer hangs up. The right tradie dispatched based on location and skill set.",
    color: "from-orange-500 to-amber-600",
  },
  {
    name: "Automotive",
    href: "/au/industries/automotive",
    icon: Car,
    description:
      "Service bookings, parts inquiries, rego inspections, and quote requests. Workshop staff stop dropping tools to answer the phone every twenty minutes.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "Recruitment & HR",
    href: "/au/industries/recruitment-hr",
    icon: Users,
    description:
      "Candidate screening calls, interview scheduling, and reference checks. Initial conversations are handled at scale, so your team only speaks to the ones who genuinely make the shortlist.",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    name: "Government",
    href: "/au/industries/government",
    icon: Globe,
    description:
      "Citizen queries routed to the right department, appointment booking for services, and information requests answered without callers being stuck on hold for forty minutes.",
    color: "from-green-500 to-emerald-600",
  },
  {
    name: "Security",
    href: "/au/industries/security",
    icon: Shield,
    description:
      "Alarm callouts, monitoring queries, patrol requests, and service scheduling. Emergencies escalated instantly, routine questions handled without waking anyone up.",
    color: "from-slate-500 to-slate-600",
  },
];

const usIndustries = [
  { name: "Healthcare", href: "/industries/healthcare", icon: Stethoscope, description: "Patient scheduling, intake triage, prescription refills", color: "from-rose-500 to-rose-600" },
  { name: "Dental", href: "/industry/dental", icon: Smile, description: "New patient scheduling, reminders, insurance questions", color: "from-cyan-500 to-cyan-600" },
  { name: "Law Firm", href: "/industries/law-firm", icon: Scale, description: "Client intake, consultation scheduling, case updates", color: "from-red-500 to-red-600" },
  { name: "Real Estate", href: "/industries/real-estate", icon: Building2, description: "Lead qualification, showings, property inquiries", color: "from-amber-500 to-orange-500" },
  { name: "HVAC", href: "/industries/hvac", icon: Wind, description: "Service scheduling, emergency dispatch, tune-ups", color: "from-blue-500 to-indigo-600" },
  { name: "Plumbing", href: "/industries/plumbing", icon: Droplets, description: "Emergency calls, job booking, technician dispatch", color: "from-sky-500 to-blue-600" },
  { name: "Education", href: "/industries/education", icon: GraduationCap, description: "Enrollment inquiries, class scheduling, communications", color: "from-emerald-500 to-emerald-600" },
  { name: "Electricians", href: "/industries/electrician", icon: Zap, description: "Service requests, estimates, job scheduling", color: "from-yellow-500 to-amber-500" },
  { name: "Roofing", href: "/industry/roofing", icon: Home, description: "Inspection requests, quote follow-ups, storm response", color: "from-orange-500 to-red-500" },
  { name: "Locksmith", href: "/industries/locksmith", icon: Lock, description: "Emergency lockout response, key duplication, coverage", color: "from-slate-500 to-slate-600" },
  { name: "Automotive Repair", href: "/industries/automotive", icon: Car, description: "Service booking, maintenance reminders, parts inquiries", color: "from-yellow-500 to-orange-500" },
  { name: "Insurance", href: "/industry/insurance", icon: Shield, description: "Policy inquiries, claims routing, lead follow-ups", color: "from-teal-500 to-teal-600" },
  { name: "Salons & Spa", href: "/industries/salon-and-spa", icon: Sparkles, description: "Appointment booking, availability, rebooking calls", color: "from-pink-500 to-pink-600" },
  { name: "Restaurants", href: "/industries/resturant", icon: UtensilsCrossed, description: "Reservations, menu inquiries, waitlist handling", color: "from-red-500 to-rose-600" },
];

export default function IndustriesSection({ isUS }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const primaryIndustries = [
    {
      icon: Stethoscope,
      title:isUS? "Healthcare":"Clinical Practices",
      subtitle:isUS? "Patient Experience":"Clinical Practices",
      href: isUS ? "/industries/healthcare" : "/au/industries/healthcare",
      description: isUS
        ? "Patient scheduling, intake triage, prescription refill routing, after-hours coverage, and full HIPAA-compliant logging. Your front desk focuses on patients standing right in front of them while Callacy handles the rest."
        : "Patient bookings, repeat scripts, after-hours triage, Medicare-aware intake. Every call logged in line with the Australian Privacy Principles. Your reception team stops fielding endless phone queues and gets back to looking after the people standing in front of them.",
      color: "rose",
      features: isUS?["Intelligent scheduling", "Patient intake triage", "Prescription refills", "HIPAA-compliant logging"]
    :['Bulk billing routing','Repeat scripts ','Telehealth triage','APP compliant']},
    {
      icon: Building2,
      title: "Real Estate",
      subtitle: isUS ? "Property Management" : "Property Management & Sales",
      href: isUS ? "/industries/real-estate" : "/au/industries/real-estate",
      description: isUS
        ? "Qualifies every buyer and seller lead from the first ring, books showings automatically, dispatches maintenance, and syncs across all your properties. No lead sits unanswered while your agents are on the road."
        : "Buyer inquiries qualified before they get to an agent. Inspections booked at any hour. Maintenance calls routed to the on-call tradie. Bond questions answered automatically. Leads that used to walk to the next agent on the list stop walking.",
      color: "amber",
      features: isUS?["Lead pre-qualification", "Automated showings", "Maintenance requests", "Multi-property sync"]
      :['Lead qualification ','Open inspections','Maintenance dispatch','Lease enquiries'],
    },
    {
      icon: isUS ? Scale : Landmark,
      title: isUS ? "Legal" : "Trades & Services:",
      subtitle: isUS ? "Law Firms & Intake" : "Job Booking & Dispatch",
      href: isUS ? "/industries/law-firm" : "/au/industries/tradies",
      description: isUS
        ? "Captures every potential client call, runs structured intake, books consultations, runs conflict checks, and routes urgent matters to the right attorney with a complete record of every conversation."
        : "lumbers. Sparkies. Builders. Cleaners. The trades that live or die by the phone get a system that books jobs the way you actually run them. Job sheets created on the spot. The right person dispatched based on location and workload. Quotes sent before the call wraps up.",
      color: "blue",
      features: isUS
        ? ["Client intake", "Consultation booking", "Conflict checks", "Full call logging"]
        : ["Emergency dispatch", "Quote on call ", "Job sheet auto-creation", "Skill-based routing"],
    },
  ];

  const navIndustries = isUS ? usIndustries : globalIndustries;

  return (
    <section id="industries" className="py-24 cv-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-background dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-700/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-rose-500/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="text-center mb-16"
        >
          <m.h3 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Built for the Way Your Industry{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              Actually Takes Calls
            </span>
          </m.h3>
          <m.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {isUS
              ? "A patient calling about a prescription is not the same conversation as a homeowner calling about a leaking pipe at midnight. Callacy knows the difference. The voice, the tools, the workflows, and the integrations- all of it configured around how your specific industry actually runs its front office."
              : "A patient ringing about a script needs a different response than a homeowner ringing about a burst pipe at midnight. Callacy understands the difference. Voice, urgency, routing, and follow-up all shape themselves around how your industry does business day to day."}
          </m.p>
        </m.div>

        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8"
        >
          {primaryIndustries.map((industry, index) => (
            <m.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Link href={industry.href} className="block h-full">
              <div className="h-full relative group cursor-pointer">
                <div className={`absolute -inset-2 bg-gradient-to-r ${
                  industry.color === "rose" ? "from-rose-500/20 to-orange-500/20" :
                  industry.color === "amber" ? "from-amber-500/20 to-yellow-500/20" :
                  "from-blue-500/20 to-cyan-500/20"
                } rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="h-full relative rounded-3xl border border-slate-200 dark:border-white/10  overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                  <div className={`h-2 w-full bg-gradient-to-r ${
                    industry.color === "rose" ? "from-rose-500 to-orange-500" :
                    industry.color === "amber" ? "from-amber-500 to-yellow-500" :
                    "from-blue-500 to-cyan-500"
                  }`} />

                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        industry.color === "rose" ? "bg-rose-50 dark:bg-rose-500/10 text-rose-600" :
                        industry.color === "amber" ? "bg-amber-50 dark:bg-amber-500/10 text-amber-600" :
                        "bg-blue-50 dark:bg-blue-500/10 text-blue-600"
                      }`}>
                        <industry.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{industry.title}</h3>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{industry.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                      {industry.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {industry.features.map((feature, fIndex) => (
                        <span
                          key={fIndex}
                          className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/5"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              </Link>
            </m.div>
          ))}
        </m.div>

        {/* Secondary Industries Grid */}
        {isUS && <p className="p-5 text-center">Pick the agent that fits your business and customize it in minutes. Each one comes pre-trained on how your industry actually talks to customers. Or build your own from scratch with Custom Agents.</p>}
         {!isUS && <p className="p-5 text-center">Whether you take calls all day or only when the system pings, Callacy is built around how your industry actually works. Each agent comes pre-trained for your sector. Tweak the wording, lock in your offers, pick a voice. You're answering live the same morning.</p>}
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          {navIndustries.map((item) => (
            <m.div
              key={item.href}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <Link href={item.href}>
                <a className="group flex items-center justify-center relative flex-col p-5 rounded-2xl bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-primary/30 transition-all duration-300 shadow-sm cursor-pointer">
                  <div className="flex items-center flex-col justify-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg shadow-black/10`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm text-center font-bold text-slate-900 dark:text-white mb-1">{item.name} Agent</h4>
                      <p className="text-xs text-center text-slate-500 dark:text-slate-400 ">{item.description}</p>
                    </div>
                  </div>
                </a>
              </Link>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}