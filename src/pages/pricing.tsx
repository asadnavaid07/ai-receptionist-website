import { useState, useEffect } from "react";
import { COUNTRY_CONFIGS, type CountryCode, type CountryPricingConfig } from "@/lib/country-pricing";
import { useSEO } from "@/lib/seo";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Phone,
  Check,
  X,
  Zap,
  Building2,
  Sparkles,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
  icon: any;
  gradient: string;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Pay As You Go",
    price: "$0.25",
    period: "/min",
    description: "No monthly commitment. Pay only for what you use.",
    icon: Zap,
    gradient: "from-blue-500 to-cyan-500",
    cta: "Get Started",
    features: [
      "No included minutes — pay per use",
      "3 AI agents",
      "2 concurrent calls",
      "$0.25 per minute",
      "1 free phone number included",
      "Basic analytics dashboard",
      "Standard voice quality",
      "Email support",
      "API access",
      "Call recordings",
      "Quote Automation",
      "Invoice Automation",
      "Appointment Booking",
    ],
  },
  {
    name: "Starter",
    price: "$89",
    period: "/month",
    description: "Perfect for small businesses getting started with AI voice agents.",
    icon: Phone,
    gradient: "from-red-500 to-rose-600",
    cta: "Start Free Trial",
    features: [
      "500 minutes per month",
      "3 AI agents",
      "2 concurrent calls",
      "1 free phone number included",
      "2 NL Workflow Automations/month",
      "Basic analytics dashboard",
      "Standard voice quality",
      "Email support",
      "API access",
      "Call recordings",
      "Quote Automation",
      "Invoice Automation",
      "Appointment Booking",
    ],
  },
  {
    name: "Professional",
    price: "$249",
    period: "/month",
    description: "For growing businesses that need more power and flexibility.",
    icon: Sparkles,
    gradient: "from-rose-500 to-pink-500",
    highlighted: true,
    cta: "Start Free Trial",
    features: [
      "1,800 minutes per month",
      "10 AI agents",
      "5 concurrent calls",
      "1 free phone number included",
      "5 NL Workflow Automations/month",
      "Advanced analytics & reporting",
      "HD voice quality",
      "Priority email & chat support",
      "Full API access",
      "Call recordings & transcripts",
      "Custom agent personalities",
      "Webhook integrations",
      "CRM integrations",
      "Quote Automation",
      "Invoice Automation",
      "Appointment Booking",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions for large organizations with complex needs.",
    icon: Building2,
    gradient: "from-orange-500 to-red-500",
    cta: "Contact Sales",
    features: [
      "Unlimited minutes",
      "Unlimited AI agents",
      "Unlimited concurrent calls",
      "1 free phone number included",
      "Unlimited NL Workflow Automations",
      "Enterprise analytics suite",
      "Ultra HD voice quality",
      "Dedicated account manager",
      "24/7 phone support",
      "White-label solution",
      "Custom integrations",
      "SLA guarantees",
      "On-premise deployment option",
      "Advanced security features",
      "Custom training & onboarding",
      "Quote Automation",
      "Invoice Automation",
      "Appointment Booking",
    ],
  },
];

const comparisonFeatures = [
  { name: "Monthly Minutes", payg: "Pay per use", starter: "500", professional: "1,800", enterprise: "Unlimited" },
  { name: "Per-Minute Cost", payg: "$0.25/min", starter: "Included", professional: "Included", enterprise: "Included" },
  { name: "AI Agents", payg: "3", starter: "3", professional: "10", enterprise: "Unlimited" },
  { name: "Concurrent Calls", payg: "2", starter: "2", professional: "5", enterprise: "Unlimited" },
  { name: "Free Phone Number", payg: "1 included", starter: "1 included", professional: "1 included", enterprise: "1 included" },
  { name: "NL Workflow Automations", payg: "3 free/month", starter: "2 included", professional: "5 included", enterprise: "Unlimited" },
  { name: "Quote Automation", payg: true, starter: true, professional: true, enterprise: true },
  { name: "Invoice Automation", payg: true, starter: true, professional: true, enterprise: true },
  { name: "Appointment Booking", payg: true, starter: true, professional: true, enterprise: true },
  { name: "Analytics Dashboard", payg: "Basic", starter: "Basic", professional: "Advanced", enterprise: "Enterprise Suite" },
  { name: "Voice Quality", payg: "Standard", starter: "Standard", professional: "HD", enterprise: "Ultra HD" },
  { name: "API Access", payg: true, starter: true, professional: true, enterprise: true },
  { name: "Call Recordings", payg: true, starter: true, professional: true, enterprise: true },
  { name: "Transcriptions", payg: false, starter: false, professional: true, enterprise: true },
  { name: "Webhook Integrations", payg: false, starter: false, professional: true, enterprise: true },
  { name: "CRM Integrations", payg: false, starter: false, professional: true, enterprise: true },
  { name: "Custom Agent Personas", payg: false, starter: false, professional: true, enterprise: true },
  { name: "White-Label Solution", payg: false, starter: false, professional: false, enterprise: true },
  { name: "Dedicated Support", payg: false, starter: false, professional: false, enterprise: true },
  { name: "SLA Guarantees", payg: false, starter: false, professional: false, enterprise: true },
  { name: "On-Premise Option", payg: false, starter: false, professional: false, enterprise: true },
];

const pricingFaqs = [
  {
    question: "How does the free trial work?",
    answer: "Start with a 14-day free trial on any plan. No credit card required. You'll get full access to all features of your chosen plan. At the end of the trial, you can subscribe to continue or downgrade to a lower tier."
  },
  {
    question: "What counts as a minute?",
    answer: "Minutes are counted based on actual call duration. Both inbound and outbound calls count towards your monthly limit. Calls are rounded up to the nearest minute. Unused minutes do not roll over to the next month."
  },
  {
    question: "Can I change plans at any time?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. When upgrading, the new plan takes effect immediately and you'll be charged a prorated amount. When downgrading, the change takes effect at the start of your next billing cycle."
  },
  {
    question: "What happens if I exceed my minutes?",
    answer: "If you exceed your monthly minutes, calls will continue to work but you'll be charged overage fees. Starter: $0.12/min, Professional: $0.10/min. We'll notify you at 80% and 100% of your limit. Pay As You Go and Enterprise customers have no overage fees — PAYG is billed per minute and Enterprise has unlimited minutes."
  },
  {
    question: "Do you offer annual billing?",
    answer: "Yes! Annual billing gives you 1 month free (8% discount). Pay upfront for the year and save significantly. Contact our sales team for annual billing options."
  },
  {
    question: "What integrations are included?",
    answer: "Professional and Enterprise plans include integrations with popular CRMs (Salesforce, HubSpot, Zoho), calendars (Google, Outlook), and webhook support for custom integrations. Enterprise plans can request custom integrations."
  },
  {
    question: "Is there a setup fee?",
    answer: "No setup fees for Pay As You Go, Starter, and Professional plans. Enterprise plans may have a one-time setup fee depending on customization requirements, but this is waived with annual contracts."
  },
  {
    question: "What kind of support is included?",
    answer: "Pay As You Go and Starter include email support (48-hour response). Professional includes priority email and chat support (4-hour response). Enterprise includes a dedicated account manager and 24/7 phone support with guaranteed response times."
  },
];

function FeatureCell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="h-5 w-5 text-green-400 mx-auto" />
    ) : (
      <X className="h-5 w-5 text-gray-600 mx-auto" />
    );
  }
  return <span className="text-gray-300">{value}</span>;
}

function getCountryFromUrl(): CountryPricingConfig {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("country") as CountryCode | null;
  return code && COUNTRY_CONFIGS[code] ? COUNTRY_CONFIGS[code] : COUNTRY_CONFIGS.us;
}

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("monthly");
  const [countryConfig, setCountryConfig] = useState<CountryPricingConfig>(() => getCountryFromUrl());

  useEffect(() => {
    setCountryConfig(getCountryFromUrl());
  }, []);

  useSEO({
    title: "Pricing | Callacy AI Phone Agent Plans",
    description: "Transparent, flexible pricing for AI phone agents. Pay As You Go, Starter, and Professional plans. No lock-in contracts. Start with a free trial.",
    canonical: "https://callacy.com/pricing",
  });

  const tiers = pricingTiers.map(tier => {
    if (tier.name === "Pay As You Go") {
      return { ...tier, price: countryConfig.payg.price, period: countryConfig.payg.period };
    }
    if (tier.name === "Starter") {
      return { ...tier, price: countryConfig.starter.price, period: countryConfig.starter.period };
    }
    if (tier.name === "Professional") {
      return { ...tier, price: countryConfig.professional.price, period: countryConfig.professional.period };
    }
    return tier;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2" data-testid="link-home">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-rose-600 flex items-center justify-center">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-rose-500 bg-clip-text text-transparent">
                Callacy AI
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Features</Link>
              <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-docs">API Docs</Link>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">About</Link>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://app.callacy.com/login" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" data-testid="button-login">Log In</Button>
              </a>
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button className="bg-gradient-to-r from-primary to-rose-600 hover:opacity-90" data-testid="button-signup">
                  Start Free Trial
                </Button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-rose-600/5 to-background" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="pricing-title">
              Simple, Transparent{" "}
              <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                Pricing
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Your first month is free — no credit card required. Scale as you grow.
            </p>
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
              <Check className="w-3.5 h-3.5 shrink-0" />
              Every new account gets 1 month free
              <span className="text-xs font-normal opacity-60">· capped at 90 min</span>
            </div>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 bg-card/50 border border-border rounded-full p-1 mb-12">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all",
                  billingPeriod === "monthly"
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:text-foreground"
                )}
                data-testid="button-monthly"
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("annual")}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                  billingPeriod === "annual"
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:text-foreground"
                )}
                data-testid="button-annual"
              >
                Annual
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                  Save 17%
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {countryConfig.country !== "us" && (
              <div className="col-span-full flex items-center justify-center gap-2 mb-4">
                <span className="text-sm text-muted-foreground">
                  Prices shown in <span className="font-semibold text-foreground">{countryConfig.currency}</span> · {countryConfig.taxNote}
                </span>
                <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-medium">
                  {countryConfig.countryName}
                </span>
              </div>
            )}
            {tiers.map((tier, index) => (
              <motion.div key={tier.name} variants={fadeInUp}>
                <Card 
                  className={cn(
                    "h-full relative overflow-hidden transition-all duration-300",
                    tier.highlighted 
                      ? "bg-gradient-to-b from-primary/10 to-card border-primary/50 scale-105 shadow-xl shadow-primary/20" 
                      : "bg-card/50 border-border/50 hover:border-primary/30"
                  )}
                  data-testid={`card-pricing-${tier.name.toLowerCase()}`}
                >
                  {tier.highlighted && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-rose-500 to-pink-500" />
                  )}
                  <CardHeader className="pb-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4",
                      tier.gradient
                    )}>
                      <tier.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{tier.name}</CardTitle>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-4xl font-bold">
                        {tier.price === "Custom" ? tier.price : (
                          billingPeriod === "annual" && tier.name === "Starter"
                            ? countryConfig.starter.annualMonthly
                            : billingPeriod === "annual" && tier.name === "Professional"
                            ? countryConfig.professional.annualMonthly
                            : tier.price
                        )}
                      </span>
                      {tier.period && (
                        <span className="text-muted-foreground">{tier.period}</span>
                      )}
                    </div>
                    {billingPeriod === "annual" && tier.name === "Starter" && (
                      <p className="text-sm text-green-400 mt-1">
                        Billed {countryConfig.starter.annualTotal}/year
                      </p>
                    )}
                    {billingPeriod === "annual" && tier.name === "Professional" && (
                      <p className="text-sm text-green-400 mt-1">
                        Billed {countryConfig.professional.annualTotal}/year
                      </p>
                    )}
                    <CardDescription className="mt-3">{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                      <Button 
                        className={cn(
                          "w-full mb-6",
                          tier.highlighted 
                            ? "bg-gradient-to-r from-primary to-rose-600 hover:opacity-90" 
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        )}
                        data-testid={`button-cta-${tier.name.toLowerCase()}`}
                      >
                        {tier.cta}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </a>
                    <ul className="space-y-3">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-4">
              Compare{" "}
              <span className="bg-gradient-to-r from-primary to-rose-500 bg-clip-text text-transparent">
                All Features
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              See exactly what's included in each plan
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-x-auto"
          >
            <table className="w-full" data-testid="table-comparison">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold">Pay As You Go</th>
                  <th className="text-center py-4 px-4 font-semibold">Starter</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">Professional</th>
                  <th className="text-center py-4 px-4 font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <tr 
                    key={feature.name} 
                    className={cn(
                      "border-b border-border/50",
                      index % 2 === 0 ? "bg-card/30" : ""
                    )}
                    data-testid={`row-feature-${index}`}
                  >
                    <td className="py-4 px-4 text-muted-foreground">{feature.name}</td>
                    <td className="py-4 px-4 text-center">
                      <FeatureCell value={feature.payg} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <FeatureCell value={feature.starter} />
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <FeatureCell value={feature.professional} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <FeatureCell value={feature.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">FAQ</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-primary to-rose-500 bg-clip-text text-transparent">
                Questions
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              Everything you need to know about our pricing
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="w-full" data-testid="accordion-faq">
              {pricingFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                  <AccordionTrigger 
                    className="text-left hover:text-primary"
                    data-testid={`trigger-faq-${index}`}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground" data-testid={`content-faq-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-rose-600/5 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of businesses using Callacy AI to automate their phone communications.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-gradient-to-r from-primary to-rose-600 hover:opacity-90 text-lg px-8" data-testid="button-start-trial">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <Link href="/docs">
                <Button size="lg" variant="outline" className="text-lg px-8" data-testid="button-view-docs">
                  View API Docs
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              No credit card required · 1 month free · Cancel anytime <span className="text-xs opacity-60">(Trial capped at 90 min)</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-rose-600 flex items-center justify-center">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">Callacy AI</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/docs" className="hover:text-foreground transition-colors">API Docs</Link>
              <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
              <a href="mailto:support@callacy.ai" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Callacy AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
