import { useState } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import PublicPageLayout from "@/components/public-page-layout";
import AnimatedWorkflowGraphic from "@/components/how-it-works/AnimatedWorkflowGraphic";
import TimelineSection from "@/components/how-it-works/TimelineSection";
import FeatureGrid from "@/components/how-it-works/FeatureGrid";
import IndustrySelector from "@/components/how-it-works/IndustrySelector";
import WhyChooseCallacy from "@/components/how-it-works/WhyChooseCallacy";
import FAQSection from "@/components/how-it-works/FAQSection";
import CTASection from "@/components/landing/CTASection";

export default function HowItWorksPage() {
  const [location] = useLocation();
  const [email, setEmail] = useState("");
  const prefix = ["/uk", "/au", "/ca", "/nz"].find((item) => location === item || location.startsWith(`${item}/`)) ?? "";
  const isCA = prefix === "/ca";
  const isUS = prefix !== "/au";
  const scrollToCta = () => document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" });

  return (
    <PublicPageLayout
      title="How It Works"
      description="See how Callacy answers every call, qualifies leads, books appointments, and completes front-office workflows automatically."
    >
      <div className="min-h-screen overflow-x-hidden bg-white text-gray-900 selection:bg-red-700 selection:text-white dark:bg-black dark:text-white">
        <section className="relative overflow-hidden px-4 py-20 sm:py-28">
          <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-700/15 bg-red-50 px-3.5 py-1.5 text-xs font-bold text-red-700 dark:bg-red-950/30 dark:text-red-400">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive walkthrough
            </div>
            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-6xl">How Callacy Works</h1>
            <h2 className="mt-4 max-w-2xl text-lg font-semibold text-red-700 dark:text-red-400 sm:text-2xl">
              AI that answers every call, so you never miss a customer
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-gray-600 dark:text-gray-300 sm:text-lg">
              Callacy automatically answers incoming calls, qualifies leads, books appointments, answers common questions, and sends instant call summaries, allowing your team to focus on serving customers.
            </p>
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <button onClick={scrollToCta} className="inline-flex items-center justify-center gap-2 rounded-md bg-red-700 px-8 py-4 font-semibold text-white shadow-lg shadow-red-700/20 transition hover:bg-red-800">
                Start free trial <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={scrollToCta} className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white px-8 py-4 font-semibold text-gray-900 transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-white">
                Book a demo
              </button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-gray-100 pt-6 text-xs font-semibold text-gray-500 dark:border-gray-900">
              {["Instant setup", "No credit card", "Cancel anytime"].map((item) => (
                <span key={item} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-500" />{item}</span>
              ))}
            </div>
            <AnimatedWorkflowGraphic />
          </div>
        </section>

        <TimelineSection />
        <FeatureGrid />
        <IndustrySelector />
        <WhyChooseCallacy />
        <FAQSection />

        <div id="cta-section">
          <LazyMotion features={domAnimation}>
            <CTASection isUS={isUS} isCA={isCA} email={email} setEmail={setEmail} />
          </LazyMotion>
        </div>
      </div>
    </PublicPageLayout>
  );
}
