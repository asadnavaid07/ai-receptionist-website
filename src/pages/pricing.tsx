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
  Clock,
  Shield,
  TrendingUp,
  Users,
  Globe,
  Gift,
  Calendar,
  MessageSquare,
  Webhook,
  GitBranch,
  Plug,
  Star,
  Landmark,
  CheckCircle2,
  Headphones,
  BellRing,
  Ticket,
  Brain,
} from "lucide-react";
import { cn } from "@/lib/utils";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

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

const benefits = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Never miss a call again. Your AI agent answers every call, day or night, weekends and holidays included.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: TrendingUp,
    title: "Scale Instantly",
    description: "Handle 1 call or 1,000 calls simultaneously. No hiring, no training, no overhead.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "AES-256 encryption, HIPAA compliance options, and full data control. Your data stays yours.",
    color: "from-purple-500 to-violet-500",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Support callers in multiple languages and regions. One platform, worldwide coverage.",
    color: "from-orange-500 to-red-500",
  },
];

const useCases = [
  {
    icon: Phone,
    title: "Missed Call Recovery",
    description: "Automatically call back missed leads within minutes, increasing conversion rates by up to 40%.",
  },
  {
    icon: Calendar,
    title: "Appointment Booking",
    description: "Book, reschedule, and cancel appointments during live calls with real-time calendar sync.",
  },
  {
    icon: MessageSquare,
    title: "Lead Qualification",
    description: "Qualify leads using natural conversation, then route hot prospects to your sales team instantly.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Handle common inquiries, troubleshoot issues, and escalate complex cases to humans seamlessly.",
  },
];

const pricingFaqs = [
  {
    question: "How does the free trial work?",
    answer: "Every new account gets 1 month free, capped at 90 minutes. No credit card required. You'll get full access to all features. After the trial, choose a plan that fits your needs or continue on Pay As You Go."
  },
  {
    question: "What counts as a minute?",
    answer: "Minutes are counted based on actual call duration for both inbound and outbound calls. Calls are rounded up to the nearest minute. Unused monthly minutes don't roll over, but Pay As You Go lets you pay only for what you use."
  },
  {
    question: "Can I change plans at any time?",
    answer: "Yes! Upgrade or downgrade anytime. Upgrades take effect immediately with prorated billing. Downgrades take effect at your next billing cycle. No lock-in contracts."
  },
  {
    question: "What happens if I exceed my minutes?",
    answer: "If you exceed your monthly minutes, calls continue working with overage fees: Starter at $0.12/min, Professional at $0.10/min. We notify you at 80% and 100% of your limit. Pay As You Go has no overage—you pay per minute."
  },
  {
    question: "Do you offer annual billing?",
    answer: "Yes! Annual billing saves you 17% (equivalent to 2 months free). Pay upfront for the year and lock in your rate. Contact sales for annual enterprise plans."
  },
  {
    question: "What integrations are included?",
    answer: "Professional and Enterprise plans include CRM integrations (Salesforce, HubSpot, Zoho), calendar sync (Google, Outlook), and webhook support for custom workflows. Enterprise supports custom integrations."
  },
  {
    question: "Is there a setup fee?",
    answer: "No setup fees for Pay As You Go, Starter, and Professional plans. Enterprise plans may have a one-time setup fee depending on customization, often waived with annual contracts."
  },
  {
    question: "What kind of support is included?",
    answer: "Pay As You Go and Starter include email support. Professional includes priority email and chat support. Enterprise includes a dedicated account manager and 24/7 phone support with guaranteed response times."
  },
  {
    question: "Can I keep my existing phone number?",
    answer: "Yes! Port your existing number to Callacy or get a new local or toll-free number included with every plan. The process takes 1-2 weeks for porting."
  },
  {
    question: "How natural does the AI voice sound?",
    answer: "Most callers don't realize they're speaking to AI for the first minute or two, and many never do. Our voice engine uses state-of-the-art TTS with natural intonation, pauses, and emotional range."
  },
  {
    question: "What is NL Workflow Automation?",
    answer: "Natural Language Workflow Automation lets you describe business processes in plain English—like 'Call all leads from last week every Monday at 9 AM'—and Callacy compiles it into a live, executable workflow. No coding required."
  },
  {
    question: "Do you offer white-label for agencies?",
    answer: "Yes! Enterprise plans include full white-label capabilities. Rebrand the platform with your logo, manage multiple client accounts from one dashboard, set custom pricing, and resell under your brand."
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

function FeatureCell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="h-5 w-5 text-green-400 mx-auto" />
    ) : (
      <X className="h-5 w-5 text-gray-600 mx-auto" />
    );
  }
  return <span className="text-foreground">{value}</span>;
}

function getCountryFromUrl(): CountryPricingConfig {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("country") as CountryCode | null;
  return code && COUNTRY_CONFIGS[code] ? COUNTRY_CONFIGS[code] : COUNTRY_CONFIGS.us;
}

export default function PricingPage({ countryConfig }: { countryConfig?: CountryPricingConfig } = {}) {
  // const [countryConfig, setCountryConfig] = useState<CountryPricingConfig>(() => getCountryFromUrl());

  // useEffect(() => {
  //   setCountryConfig(getCountryFromUrl());
  // }, []);

  useSEO({
    title: "Pricing | Callacy AI Phone Agent Plans",
    description: "Transparent, flexible pricing for AI phone agents. Pay As You Go, Starter, and Professional plans. No lock-in contracts. Start with a free trial.",
    canonical: "https://callacy.com/pricing",
  });

  const pricing = countryConfig ?? COUNTRY_CONFIGS.us;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <PublicHeader/>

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
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Gift className="w-4 h-4" />
              Every new account gets 1 month free
            </motion.div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="pricing-title">
              Honest Pricing{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                No Per-Minute Surprises
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Start with a <span className="text-primary font-semibold">1 month free</span>, scale only when it's earning. Every new account gets one month free (capped at 90 minutes).
            </p>
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-5 py-2 text-sm font-medium text-primary mb-8">
              <Check className="w-4 h-4 text-green-500" />
              Every new account gets 1 month free
              <span className="text-xs font-normal text-primary/60">· capped at 90 min</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
     

      {/* Use Cases Section */}
     

      {/* Pricing Cards Section - From Landing Page */}
      <section id="pricing" aria-label="Callacy AI Pricing Plans" className="py-1 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         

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

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {[
              {
                name: "Pay As You Go",
                price: pricing.payg.price,
                period: pricing.payg.period,
                description: "For occasional use, no commitment.",
                features: [`1 month free`, `Pay ${pricing.payg.overageLabel} after trial`, "3 AI agents", "2 concurrent calls", "1 free phone number", "Basic analytics", "Email support", "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
              {
                name: "Starter",
                price: pricing.starter.price,
                period: pricing.starter.period,
                description: "For small businesses that miss too many calls.",
                features: ["500 minutes/month", "3 AI agents", "2 concurrent calls", "1 free phone number", "2 NL Workflow Automations/month", "Basic analytics", "Email support", `${pricing.starter.overageRate} overage`, "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
              {
                name: "Professional",
                price: pricing.professional.price,
                period: pricing.professional.period,
                description: "For growing teams handling real call volume.",
                features: ["1,800 minutes/month", "10 AI agents", "5 concurrent calls", "1 free phone number", "5 NL Workflow Automations/month", "Advanced analytics", "Priority support", "CRM integrations", `${pricing.professional.overageRate} overage`, "Quote, Invoice & Appointment Automation"],
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                description: "For organizations that need everything, unlimited.",
                features: ["Unlimited minutes", "Unlimited agents", "Unlimited concurrent calls", "1 free phone number", "Unlimited NL Workflow Automations", "White-label option", "Dedicated support", "SLA guarantee", "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
            ].map((plan, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className={`h-full relative ${plan.popular ? "border-primary bg-primary/5" : "bg-card/50 border-border/50"}`}>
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
      <PublicFooter/>
    </div>
  );
}
