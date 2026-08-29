import { m } from "framer-motion";
import { Link } from "wouter";
import { Check, ArrowRight, Tag } from "lucide-react";
import type { CountryPricingConfig } from "@/lib/country-pricing";
import { fadeInUp, staggerContainer, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
  countryConfig?: CountryPricingConfig;
  pricing: CountryPricingConfig;
}

/* Each tier gets a tinted header band over a neutral body. The tint is the
   only thing that changes between cards, so it is kept as one lookup rather
   than four near-identical class strings inline. */
const TIER_TINTS = {
  mint: "bg-emerald-50 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/15",
  cream: "bg-amber-50 border-amber-100 dark:bg-amber-500/10 dark:border-amber-500/15",
  blush: "bg-rose-50 border-rose-100 dark:bg-rose-500/10 dark:border-rose-500/15",
  stone: "bg-slate-100 border-slate-200 dark:bg-white/[0.07] dark:border-white/10",
} as const;

export default function PricingSection({ isUS, countryConfig, pricing }: Props) {
  const shouldReduce = useShouldReduceAnimations();

  const plans = [
    {
      eyebrow: "For occasional use",
      name: "Pay As You Go",
      blurb: "No commitment. Pay only for the minutes you actually use.",
      price: pricing.payg.price,
      period: pricing.payg.period,
      cta: "Get Started",
      ctaHref: "https://app.callacy.com/signup",
      tint: "mint" as const,
      popular: false,
      features: [
        "1 month free",
        `Pay ${pricing.payg.overageLabel} after trial`,
        "3 AI agents",
        "2 concurrent calls",
        "1 free phone number",
        "Basic analytics",
        "Email support",
        "Quote, Invoice & Appointment Automation",
      ],
    },
    {
      eyebrow: "For small business",
      name: "Starter",
      blurb: "For small businesses that miss too many calls.",
      price: pricing.starter.price,
      period: pricing.starter.period,
      cta: "Get Started",
      ctaHref: "https://app.callacy.com/signup",
      tint: "cream" as const,
      popular: false,
      features: [
        "500 minutes/month",
        "3 AI agents",
        "2 concurrent calls",
        "1 free phone number",
        "2 NL Workflow Automations/month",
        "Basic analytics",
        "Email support",
        `${pricing.starter.overageRate} overage`,
        "Quote, Invoice & Appointment Automation",
      ],
    },
    {
      eyebrow: "For growing teams",
      name: "Professional",
      blurb: "For growing teams handling real call volume.",
      price: pricing.professional.price,
      period: pricing.professional.period,
      cta: "Get Started",
      ctaHref: "https://app.callacy.com/signup",
      tint: "blush" as const,
      popular: true,
      features: [
        "1,800 minutes/month",
        "10 AI agents",
        "5 concurrent calls",
        "1 free phone number",
        "5 NL Workflow Automations/month",
        "Advanced analytics",
        "Priority support",
        "CRM integrations",
        `${pricing.professional.overageRate} overage`,
        "Quote, Invoice & Appointment Automation",
      ],
    },
    {
      eyebrow: "For organizations",
      name: "Enterprise",
      blurb: "Dedicated infrastructure with the controls regulated teams require.",
      price: "Custom",
      period: "",
      cta: "Get Started",
      ctaHref: "/contact-us",
      tint: "stone" as const,
      popular: false,
      features: [
        "Unlimited minutes",
        "Unlimited agents",
        "Unlimited concurrent calls",
        "1 free phone number",
        "Unlimited NL Workflow Automations",
        "White-label option",
        "Dedicated support",
        "SLA guarantee",
        "Quote, Invoice & Appointment Automation",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      aria-label="Callacy AI Pricing Plans"
      className="py-24 cv-auto dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="text-center mb-16"
        >
          <m.span
            variants={fadeInUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-gradient-to-r from-red-700/10 to-red-800/10 px-4 py-2 text-sm font-medium text-primary"
          >
            <Tag className="h-4 w-4" />
            Simple, Transparent Pricing
          </m.span>

          {/* One accented word, not half the headline - the red is doing more
              work in the badge and the CTAs below. */}
          <m.h3
            variants={fadeInUp}
            className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-[2.75rem] dark:text-white"
          >
            {isUS ? (
              <>
                Start Free, Scale Only When It Is{" "}
                <span className="bg-gradient-to-r from-red-600 to-rose-700 bg-clip-text text-transparent">
                  Earning
                </span>
              </>
            ) : (
              <>
                Honest Pricing With No{" "}
                <span className="bg-gradient-to-r from-red-600 to-rose-700 bg-clip-text text-transparent">
                  Bill Shock
                </span>
              </>
            )}
          </m.h3>

          <m.div
            variants={fadeInUp}
            aria-hidden
            className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-red-600 to-rose-500"
          />

          <m.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {isUS
              ? "Flat monthly rates. Transparent overage pricing. No surprise charges at the end of the month."
              : "Flat monthly rates. Honest overage pricing. No hidden charges, no bill shock."}
          </m.p>
          <m.div
            variants={fadeInUp}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2 text-sm font-medium text-primary"
          >
            <Check className="w-4 h-4 text-green-500" />
            Every new account gets 1 month free
            <span className="text-xs font-normal text-primary/60">· capped at 90 min</span>
          </m.div>
        </m.div>

        {countryConfig && (
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-sm text-muted-foreground">
              Prices shown in{" "}
              <span className="font-semibold text-foreground">{countryConfig.currency}</span> ·{" "}
              {countryConfig.taxNote}
            </span>
            <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-medium">
              {countryConfig.countryName}
            </span>
          </div>
        )}

        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          {plans.map((plan) => (
            <m.div key={plan.name} variants={fadeInUp} className="h-full">
              <div
                className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-stone-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none dark:bg-white/[0.02] ${
                  plan.popular
                    ? "border-primary/40 shadow-md dark:border-primary/40"
                    : "border-slate-200 dark:border-white/10"
                }`}
              >
                {/* Tinted header band */}
                <div className={`border-b px-6 py-5 ${TIER_TINTS[plan.tint]}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    {plan.eyebrow}
                  </p>
                  <h4 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {plan.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-snug text-slate-600 dark:text-slate-300">
                    {plan.blurb}
                  </p>
                </div>

                {/* Price + CTA */}
                <div className="flex flex-1 flex-col px-6 pb-6 pt-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[2.5rem] font-bold leading-none tracking-tight text-slate-900 dark:text-white">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-base font-medium text-slate-500 dark:text-slate-400">
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <div className="my-5 h-px bg-slate-200 dark:bg-white/10" />

                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-sm leading-snug text-slate-700 dark:text-slate-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* `mt-auto` pins the button to the bottom of the card, so
                      the four line up across the row even though the feature
                      lists are different lengths. Enterprise routes to the
                      contact page rather than the signup host, so it goes
                      through wouter; the rest are plain external links. */}
                  <div className="mt-auto pt-6">
                    {plan.ctaHref.startsWith("http") ? (
                      <a
                        href={plan.ctaHref}
                        data-testid={`button-pricing-${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
                        className="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                      >
                        {plan.cta}
                      </a>
                    ) : (
                      <Link href={plan.ctaHref}>
                        <a
                          data-testid={`button-pricing-${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
                          className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-300 hover:bg-slate-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                        >
                          {plan.cta}
                        </a>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </m.div>
          ))}
        </m.div>

        <div className="text-center mt-10">
          <Link href={countryConfig ? `/pricing?country=${countryConfig.country}` : "/pricing"}>
            <a
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              data-testid="link-full-pricing"
            >
              See Full Pricing Details <ArrowRight className="h-4 w-4" />
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}
