import { m } from "framer-motion";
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
  Heart,
  Users,
  Search,
  Globe,
  Wrench,
  Shield,
} from "lucide-react";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
}

export default function IndustriesSection({ isUS }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const primaryIndustries = [
    {
      icon: Stethoscope,
      title: "Healthcare",
      subtitle: "Patient Experience",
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
      description: isUS
        ? "Property Management Qualifies every buyer and seller lead from the first ring, books property showings automatically, and handles tenant and maintenance requests while your agents are out on site or in meetings. No lead sits unanswered. Lead pre-qualification, Automated showings, Maintenance requests, Multi-property sync"
        : "Qualifies leads, schedules showings, fields tenant requests — keeping your pipeline moving while you're in meetings.",
      color: "amber",
      features: ["Lead pre-qualification", "Automated showings", "Maintenance requests", "Multi-property sync"],
    },
    {
      icon: Landmark,
      title: "Financial",
      subtitle: "Lending & Services",
      description: isUS
        ? "Lending and Services Manages loan inquiries, sends payment reminder calls, and handles sensitive collections conversations with the right tone, intelligent escalation built in, and a complete audit trail on every single call. Loan pre-screening, Payment reminders, Fraud alert checks, and complete audit trails."
        : "Compliant conversations around inquiries, payments, and collections — with intelligent exception handling and full audit trails.",
      color: "blue",
      features: ["Loan pre-screening", "Payment reminders", "Fraud alert checks", "Complete audit trails"],
    },
  ];

  const secondaryIndustries = [
    { icon: GraduationCap, title: "Education", description: "Find courses, scholarships, career guidance", color: "from-emerald-500 to-emerald-600" },
    { icon: ShoppingCart, title: "E-commerce", description: "Product search, price comparison, order tracking", color: "from-purple-500 to-purple-600" },
    { icon: Scale, title: "Legal", description: "Document drafting, lawyer consultation, compliance", color: "from-red-500 to-red-600" },
    { icon: Plane, title: "Travel", description: "Flight bookings, hotel reservations, itinerary planning", color: "from-cyan-500 to-cyan-600" },
    { icon: UtensilsCrossed, title: "Food & Dining", description: "Restaurant bookings, meal planning, nutrition advice", color: "from-pink-500 to-pink-600" },
    { icon: Car, title: "Automotive", description: "Vehicle purchase, insurance, maintenance scheduling", color: "from-yellow-500 to-orange-500" },
    { icon: Heart, title: "Fitness & Wellness", description: "Workout plans, diet tracking, wellness coaching", color: "from-teal-500 to-teal-600" },
    { icon: Users, title: "Job Search", description: "Job matching, resume building, interview prep", color: "from-indigo-500 to-indigo-600" },
    { icon: Globe, title: "Government Services", description: "License renewals, document filing, benefit claims", color: "from-green-500 to-emerald-600" },
    { icon: Wrench, title: "Home Services", description: "Book repairs, technician dispatch, 24/7 emergency support", color: "from-orange-500 to-amber-600" },
    { icon: Search, title: "Market Research", description: "Survey automation, data collection, insights analysis", color: "from-blue-500 to-indigo-600" },
    { icon: Shield, title: "Security", description: "Threat monitoring, incident reporting, safety protocols", color: "from-slate-500 to-slate-600" },
  ];

  return (
    <section id="industries" className="py-24 cv-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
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
              <div className="h-full relative group">
                <div className={`absolute -inset-2 bg-gradient-to-r ${
                  industry.color === "rose" ? "from-rose-500/20 to-orange-500/20" :
                  industry.color === "amber" ? "from-amber-500/20 to-yellow-500/20" :
                  "from-blue-500/20 to-cyan-500/20"
                } rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="h-full relative rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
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
            </m.div>
          ))}
        </m.div>

        {/* Secondary Industries Grid */}
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {secondaryIndustries.map((item, index) => (
            <m.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="group relative p-5 rounded-2xl bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-primary/30 transition-all duration-300 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg shadow-black/10`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{item.title} Agent</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{item.description}</p>
                </div>
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
