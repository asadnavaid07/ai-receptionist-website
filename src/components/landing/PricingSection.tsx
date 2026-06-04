import { m } from "framer-motion";
import { Link } from "wouter";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { CountryPricingConfig } from "@/lib/country-pricing";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
  countryConfig?: CountryPricingConfig;
  pricing: CountryPricingConfig;
}

export default function PricingSection({ isUS, countryConfig, pricing }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const plans = [
    {
      name: "Pay As You Go",
      price: pricing.payg.price,
      period: pricing.payg.period,
      description: "For occasional use, no commitment.",
      features: [
        `1 month free`,
        `Pay ${pricing.payg.overageLabel} after trial`,
        "3 AI agents",
        "2 concurrent calls",
        "1 free phone number",
        "Basic analytics",
        "Email support",
        "Quote, Invoice & Appointment Automation",
      ],
      popular: false,
    },
    {
      name: "Starter",
      price: pricing.starter.price,
      period: pricing.starter.period,
      description: "For small businesses that miss too many calls.",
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
      popular: false,
    },
    {
      name: "Professional",
      price: pricing.professional.price,
      period: pricing.professional.period,
      description: "For growing teams handling real call volume.",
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
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For organizations that need everything, unlimited.",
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
      popular: false,
    },
  ];

  return (
    <section id="pricing" aria-label="Callacy AI Pricing Plans" className="py-24 cv-auto bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="text-center mb-16"
        >
          <m.h3 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
            {isUS ? (
              <>Start Free{" "}<span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Scale Only When It Is Earning</span></>
            ) : (
              <>Honest Pricing{" "}<span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">No Per-Minute Surprises</span></>
            )}
          </m.h3>
          <m.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {isUS
              ? "Whether you are a small business owner tired of missing calls after hours or an enterprise team managing high call volumes across multiple locations, Callacy has a plan built around your actual needs. Every new account starts with one full month free, capped at 90 minutes. Flat monthly rates. Transparent overage pricing. No surprise charges at the end of the month."
              : <span>Start with a <span className="text-primary font-semibold">1 month free</span>, scale only when it's earning. Every new account gets one month free (capped at 90 minutes).</span>}
          </m.p>
          <m.div variants={fadeInUp} className="mt-4 inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-5 py-2 text-sm font-medium text-primary">
            <Check className="w-4 h-4 text-green-500" />
            Every new account gets 1 month free
            <span className="text-xs font-normal text-primary/60">· capped at 90 min</span>
          </m.div>
        </m.div>

        {countryConfig && (
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-sm text-muted-foreground">
              Prices shown in <span className="font-semibold text-foreground">{countryConfig.currency}</span> · {countryConfig.taxNote}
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
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
          {plans.map((plan, index) => (
            <m.div key={index} variants={fadeInUp}>
              <Card className={`h-full relative group overflow-hidden ${plan.popular ? "border-primary bg-primary/5" : "bg-card/50 border-border/50"} hover:shadow-xl transition-all duration-300`}>
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${plan.popular ? "from-red-500 to-red-700" : "from-slate-400 to-slate-600"} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-red-700 to-red-800 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.popular ? "bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90" : ""}`}
                    variant={plan.popular ? "default" : "outline"}
                    data-testid={`button-pricing-${plan.name.toLowerCase()}`}
                    onClick={() => { window.location.href = "https://app.callacy.com/signup"; }}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </m.div>
          ))}
        </m.div>

        <div className="text-center mt-8">
          <Link href={countryConfig ? `/pricing?country=${countryConfig.country}` : "/pricing"}>
            <Button variant="link" className="text-primary" data-testid="link-full-pricing">
              See Full Pricing Details <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}