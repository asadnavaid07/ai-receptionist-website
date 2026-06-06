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
  { name: "Healthcare", href: "/au/industries/healthcare", icon: Stethoscope, description: "Patient scheduling, intake triage, prescription refills", color: "from-rose-500 to-rose-600" },
  { name: "Real Estate", href: "/au/industries/real-estate", icon: Building2, description: "Lead qualification, showings, property inquiries", color: "from-amber-500 to-orange-500" },
  { name: "Financial Services", href: "/au/industries/financial-services", icon: Landmark, description: "Loan inquiries, payment reminders, compliance", color: "from-blue-500 to-indigo-600" },
  { name: "Legal", href: "/au/industries/legal", icon: Scale, description: "Client intake, consultation scheduling, case updates", color: "from-red-500 to-red-600" },
  { name: "Education", href: "/au/industry/education", icon: GraduationCap, description: "Enrolment inquiries, course info, parent communications", color: "from-emerald-500 to-emerald-600" },
  { name: "E-commerce & Retail", href: "/au/industries/e-commerce", icon: ShoppingCart, description: "Order status, returns, customer support at scale", color: "from-purple-500 to-purple-600" },
  { name: "Hospitality & Travel", href: "/au/industries/hospital-travel", icon: Plane, description: "Bookings, reservations, itinerary planning", color: "from-cyan-500 to-cyan-600" },
  { name: "Tradies", href: "/au/industries/tradies", icon: Wrench, description: "Job booking, quote requests, technician dispatch", color: "from-orange-500 to-amber-600" },
  { name: "Automotive", href: "/au/industries/automotive", icon: Car, description: "Service booking, maintenance reminders, parts inquiries", color: "from-yellow-500 to-orange-500" },
  { name: "Recruitment & HR", href: "/au/industries/recruitment-hr", icon: Users, description: "Candidate screening, interview scheduling, intake", color: "from-indigo-500 to-indigo-600" },
  { name: "Government", href: "/au/industries/government", icon: Globe, description: "Service inquiries, appointment booking, routing", color: "from-green-500 to-emerald-600" },
  { name: "Security", href: "/au/industries/security", icon: Shield, description: "Site queries, dispatch coordination, after-hours cover", color: "from-slate-500 to-slate-600" },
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
      title: "Healthcare",
      subtitle: "Patient Experience",
      href: isUS ? "/industries/healthcare" : "/au/industries/healthcare",
      description: isUS
        ? "Patient Experience Callacy handles patient scheduling, answers intake questions, routes prescription refill requests, and covers every after-hours call with HIPAA-compliant logging built in as standard. Your front desk gets to focus on the patients standing right in front of them. Intelligent scheduling, patient intake triage, prescription refills, HIPAA-compliant logging."
        : "Handles patient conversations end-to-end, from booking to follow-up, with HIPAA-compliant logging baked in.",
      color: "rose",
      features: ["Intelligent scheduling", "Patient intake triage", "Prescription refills", "HIPAA-compliant logging"],
    },
    {
      icon: Building2,
      title: "Real Estate",
      subtitle: "Property Management",
      href: isUS ? "/industries/real-estate" : "/au/industries/real-estate",
      description: isUS
        ? "Property Management Qualifies every buyer and seller lead from the first ring, books property showings automatically, and handles tenant and maintenance requests while your agents are out on site or in meetings. No lead sits unanswered. Lead pre-qualification, Automated showings, Maintenance requests, Multi-property sync"
        : "Qualifies leads, schedules showings, fields tenant requests — keeping your pipeline moving while you're in meetings.",
      color: "amber",
      features: ["Lead pre-qualification", "Automated showings", "Maintenance requests", "Multi-property sync"],
    },
    {
      icon: isUS ? Scale : Landmark,
      title: isUS ? "Legal" : "Financial",
      subtitle: isUS ? "Law Firms & Intake" : "Lending & Services",
      href: isUS ? "/industries/law-firm" : "/au/industries/financial-services",
      description: isUS
        ? "Captures every potential client call, runs structured intake, books consultations, and routes urgent matters to the right attorney — with a complete record of every conversation. Client intake, consultation booking, conflict checks, and full call logging."
        : "Compliant conversations around inquiries, payments, and collections — with intelligent exception handling and full audit trails.",
      color: "blue",
      features: isUS
        ? ["Client intake", "Consultation booking", "Conflict checks", "Full call logging"]
        : ["Loan pre-screening", "Payment reminders", "Fraud alert checks", "Complete audit trails"],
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
              ? "A patient calling about a prescription is not the same conversation as a homeowner calling about a leaking pipe at midnight. Callacy knows the difference. The voice, the tone, the questions it asks, and the way it routes every call, all of it configured around how your specific industry actually talks to people on the phone."
              : "Different industries, different conversations, same intelligent voice underneath. See how Callacy adapts to your work environment."}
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
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-20 flex flex-wrap justify-center gap-4"
        >
          {navIndustries.map((item) => (
            <m.div
              key={item.href}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <Link href={item.href}>
                <a className="group relative block p-5 rounded-2xl bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-primary/30 transition-all duration-300 shadow-sm cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg shadow-black/10`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{item.name} Agent</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{item.description}</p>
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