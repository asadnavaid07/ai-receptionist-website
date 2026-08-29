import { m } from "framer-motion";
import { Star, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
  isUK?: boolean;
  isCA?: boolean;
  isNZ?: boolean;
}

export default function TestimonialsSection({ isUS, isUK = false, isCA = false, isNZ = false }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const secondaryTestimonials = isNZ
    ? [
        {
          quote: "We kept missing calls whenever we were out on a job. Callacy picks up now, takes down the details, and gets the message to the right tradie before we're even back at the van.",
          name: "Mick Sullivan",
          initials: "MS",
          title: "Trade Business Owner",
          company: "Hamilton",
          metric: "No more missed job calls",
          color: "from-orange-500 to-amber-500",
        },
        {
          quote: "Callacy answers every rental enquiry the moment it comes in, qualifies the caller, and books the viewing straight into our calendar. Our agents walk into every open home already briefed.",
          name: "Sales Manager",
          initials: "AP",
          title: "Sales Manager",
          company: "Auckland Property Group",
          metric: "Faster viewing bookings",
          color: "from-red-700 to-red-800",
        },
      ]
    : isCA
    ? [
        {
          quote: "Being a mortgage broker means I am always on a call when new clients try to reach me. Callacy handles those inbound calls now, qualifies the basics, and drops me a summary. Three new clients in the first month came through calls I would have missed without it.",
          name: "Mortgage Broker",
          initials: "BC",
          title: "Independent",
          company: "British Columbia",
          metric: "3 new clients in month one",
          color: "from-orange-500 to-amber-500",
        },
        {
          quote: "I thought it would feel robotic. It does not. My customers have no idea they are speaking to an AI front desk and honestly neither would I if I did not know. Setup was painless and the difference it has made to how smoothly my business runs is significant.",
          name: "Business Owner",
          initials: "AB",
          title: "Home Services",
          company: "Alberta",
          metric: "Customers can't tell it's AI",
          color: "from-red-700 to-red-800",
        },
      ]
    : isUK
    ? [
        {
          quote: "Our lead response time used to be measured in hours. Now it's seconds. The system and our CRM work together automatically, and we've booked 40% more viewings since switching.",
          name: "James Whitfield",
          initials: "JW",
          title: "Director",
          company: "Whitfield & Co. Estate Agents",
          metric: "40% more viewings booked",
          color: "from-orange-500 to-amber-500",
        },
        {
          quote: "Out-of-hours calls used to either go to voicemail or wake somebody up. Emergencies get routed straight through now, and the routine stuff gets handled without anyone losing sleep over it.",
          name: "Aisha Bashir",
          initials: "AB",
          title: "Owner",
          company: "Apex Plumbing & Heating",
          metric: "24/7 coverage, zero missed emergencies",
          color: "from-red-700 to-red-800",
        },
      ]
    : [
    {
      quote: isUS
        ? "Our lead response time used to be measured in hours. Now it's measured in seconds. The CRM and dialer work together automatically, and we've booked 40% more showings since switching."
        : "Our front desk used to drown in the phone. Now they barely touch it. Bookings happen automatically, scripts get routed where they need to go, and the team can actually look after the patients standing right in front of them.",
      name:isUS? "Marcus Johnson":"Dr. Priya Kapoor ",
      initials:isUS?"MJ":"PK",
      title:isUS? "Broker":"Practice Manager",
      company: isUS?"Premier Realty":"North Shore Family Clinic",
      metric: isUS ?"40% more showings":"70% fewer phone interruptions",
      color: "from-orange-500 to-amber-500",
    },
    {
      quote:isUS? "After-hours calls used to either go to voicemail or wake somebody up. Emergencies get routed straight through now, and the routine stuff is handled without anyone losing sleep.":"We were watching inquiries walk to the agent who answered fastest. Callacy answers fastest. Every time. Our conversion on first-call leads has more than doubled since switching",
      name:isUS? "Linda Martinez":"Liam Bennett",
      initials:isUS?"LM":"LB",
      title:isUS? "Owner":"Director",
      company: isUS?"QuickFix Plumbing":"Bennett Property Group",
      metric:isUS? "24/7 coverage":"2x first-call conversion",
      color: "from-red-700 to-red-800",
    },
  ];

  return (
    <section id="testimonials" className="py-24 cv-auto relative overflow-hidden ">
      <div className="absolute inset-0 bg-background dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-current" />
            {isNZ ? "Trusted by Businesses Across New Zealand" : isCA ? "What Canadian Businesses Are Saying" : isUK ? "Trusted by 500+ UK Businesses" : "Trusted by 500+ Businesses"}
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            Real Results from{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              Real Businesses
            </span>
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {isNZ
              ? "Businesses across New Zealand — from Hamilton tradies to Auckland clinics — rely on Callacy to answer every call. Here is what changed for them."
              : isCA
              ? "Businesses across Canada — from Ontario clinics to BC brokers — rely on Callacy to answer every call. Here is what changed for them."
              : isUK
              ? "Hundreds of businesses across the UK have already made the switch. Here's what changed for them."
              : isUS
              ? "Hundreds of businesses have already made the switch. Here is what changed."
              : "Join hundreds of businesses already transforming their customer communications."}
          </p>
        </m.div>

        {/* Featured Testimonial */}
        <m.div
  {...getAnimation(shouldReduce, fadeInUp)}
  viewport={{ once: true }}
  className="mb-12"
  whileHover={{ y: -8, scale: 1.01 }}
>
  <div className="relative group bg-gradient-to-br from-red-700/10 via-red-800/10 to-pink-500/10 dark:bg-black dark:from-black dark:via-black rounded-3xl p-8 md:p-12 border border-primary/20 transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-[0_0_60px_rgba(220,38,38,0.25)]">

    {/* glow aura */}
    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 bg-red-500/10 blur-3xl -z-10" />

    {/* quote mark */}
    <div className="absolute top-6 right-8 text-8xl text-primary/10 font-serif">
      "
    </div>

    <div className="flex flex-col md:flex-row items-center gap-8">
      {/* avatar */}
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center text-white text-3xl font-bold shadow-xl flex-shrink-0 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]">
      {isNZ ? "ND" : isCA ? "ON" : isUK ? "PS" : isUS ? "SC" : "MS"}
      </div>

      {/* content */}
      <div className="flex-1 text-center md:text-left">
        <p className="text-xl md:text-2xl font-medium mb-6 leading-relaxed">
          {isNZ
            ? "Monday mornings used to bury our front desk. Now Callacy takes the overflow, and our reception team only deals with calls that actually need a person. Bookings land straight in the calendar and nothing slips through anymore."
            : isCA
            ? "We have two clinic locations in Ontario and call management was genuinely out of control during peak hours. Callacy stepped in and handled the entire front desk call load. Bookings went up, our staff got breathing room, and our French-speaking patients finally get the same quality of service as everyone else."
            : isUK
            ? "Callacy completely changed how we handle patient calls. We stopped losing appointment requests, our practice management system stays up to date on its own, and invoicing's sorted before I've even opened my laptop. It replaced four different tools we were paying for."
            : isUS
            ? "Callacy has completely changed how we handle patient calls. We stopped losing appointment requests, the CRM stays updated on its own, and invoicing happens before I even open my laptop. It replaced four different tools we were paying for."
            : "We were missing roughly four jobs a week from after-hours callouts going to voicemail. That number is now zero. Callacy answers, takes the details, and dispatches the right tradie. The whole thing pays for itself by Wednesday."}
        </p>

        <div className="flex items-center justify-center md:justify-start gap-4">
          <div>
            <div className="font-bold text-lg">{isNZ ? "Practice Manager" : isCA ? "Clinic Operations Manager" : isUK ? "Dr. Priya Sharma" : isUS ? "Dr. Sarah Chen" : "Mick Sullivan"}</div>
            <div className="text-muted-foreground">
              {isNZ ? "North Shore Dental Clinic" : isCA ? "Multi-location Clinic, Ontario" : isUK ? "Practice Manager, Thameside Dental Practice" : isUS ? "Medical Director, Wellness Medical Group" : "Owner, Sullivan & Sons Electrical"}
            </div>
          </div>

          <div className="hidden md:flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="w-5 h-5 text-yellow-500 fill-current"
              />
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* badge */}
    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-500 text-white text-sm font-medium rounded-full shadow-lg transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(34,197,94,0.5)]">
      {isNZ ? "Front desk overflow handled" : isCA ? "More bookings, less front-desk overload" : isUK ? "40% increase in bookings" : isUS ? "40% increase in bookings" : "Zero missed callouts"}
    </div>
  </div>
</m.div>

        {/* Other Testimonials */}
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-6"
        >
          {secondaryTestimonials.map((testimonial, index) => (
            <m.div key={index} variants={fadeInUp}>
              <Card className="h-full bg-white/80 dark:bg-black backdrop-blur border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all group relative overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${testimonial.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0`}>
                      {testimonial.initials}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{testimonial.name}</div>
                          <div className="text-sm text-muted-foreground">{testimonial.title}, {testimonial.company}</div>
                        </div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.quote}"</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-medium rounded-full">
                    <TrendingUp className="w-4 h-4" />
                    {testimonial.metric}
                  </div>
                </CardContent>
              </Card>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}