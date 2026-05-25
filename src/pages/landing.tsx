import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { type CountryPricingConfig, COUNTRY_CONFIGS, ALL_COUNTRY_CODES, COUNTRY_ROUTES } from "@/lib/country-pricing";
import type { ConversationDemoHandle } from "@/components/conversation-demo";
import type { VibeBuilderWidgetDemoHandle } from "@/components/vibe-builder-widget-demo";
import PublicHeader from "@/components/layout/public-header";
import HeroComponent from "@/components/Hero";
import PublicFooter from "@/components/layout/public-footer";
import { FAQ_ITEMS, USFAQ_ITEMS } from "@/components/landing/faqData";

// framer-motion is NOT imported at the top level — it only loads after the hero renders
const MotionProvider = lazy(() =>
  import("framer-motion").then(({ LazyMotion, domAnimation }) => ({
    default: function MotionProv({ children }: { children: React.ReactNode }) {
      return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
    },
  }))
);

const DemoSection = lazy(() => import("@/components/landing/DemoSection"));
const FeaturesSection = lazy(() => import("@/components/landing/FeaturesSection"));
const NLWorkflowSection = lazy(() => import("@/components/landing/NLWorkflowSection"));
const WorkflowsSection = lazy(() => import("@/components/landing/WorkflowsSection"));
const HowItWorksSection = lazy(() => import("@/components/landing/HowItWorksSection"));
const IndustriesSection = lazy(() => import("@/components/landing/IndustriesSection"));
const PricingSection = lazy(() => import("@/components/landing/PricingSection"));
const TestimonialsSection = lazy(() => import("@/components/landing/TestimonialsSection"));
const FAQSection = lazy(() => import("@/components/landing/FAQSection"));
const CTASection = lazy(() => import("@/components/landing/CTASection"));

const VibeBuilderWidgetDemo = lazy(() =>
  import("@/components/vibe-builder-widget-demo").then((m) => ({ default: m.VibeBuilderWidgetDemo }))
);

export default function Landing({ countryConfig }: { countryConfig?: CountryPricingConfig } = {}) {
  const [email, setEmail] = useState("");
  const [activeFaqCategory, setActiveFaqCategory] = useState(0);
  const demoRef = useRef<ConversationDemoHandle>(null);
  const vibeBuilderRef = useRef<VibeBuilderWidgetDemoHandle>(null);
  const [customAgent, setCustomAgent] = useState<{ demoToken: string; agentName: string } | null>(null);
  const [vibeBuilderMounted, setVibeBuilderMounted] = useState(false);
  const pendingVibeUrlRef = useRef<string | null>(null);

  // Sections + framer-motion only load AFTER the hero has painted (post-LCP)
  const [sectionsReady, setSectionsReady] = useState(false);
  useEffect(() => {
    // Double-rAF: fires after browser has committed the first paint
    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => {
        if ("requestIdleCallback" in window) {
          (window as any).requestIdleCallback(() => setSectionsReady(true), { timeout: 1500 });
        } else {
          setSectionsReady(true);
        }
      });
      return () => cancelAnimationFrame(r2);
    });
    return () => cancelAnimationFrame(r1);
  }, []);

  // Defer VibeBuilderWidgetDemo until after LCP; mount immediately if user clicks first
  useEffect(() => {
    const t = setTimeout(() => setVibeBuilderMounted(true), 4000);
    return () => clearTimeout(t);
  }, []);

  // Poll until the ref is attached (lazy chunk may still be loading when effect fires)
  useEffect(() => {
    if (!vibeBuilderMounted || !pendingVibeUrlRef.current) return;
    const url = pendingVibeUrlRef.current;
    pendingVibeUrlRef.current = null;
    let attempts = 0;
    const poll = setInterval(() => {
      attempts++;
      if (vibeBuilderRef.current) {
        clearInterval(poll);
        vibeBuilderRef.current.open(url);
      } else if (attempts > 60) {
        clearInterval(poll);
      }
    }, 100);
    return () => clearInterval(poll);
  }, [vibeBuilderMounted]);

  const pricing = countryConfig ?? COUNTRY_CONFIGS.us;
  const isUS = countryConfig?.country === "us";

  useEffect(() => {
    const isCountryPage = !!countryConfig;

    document.title = isCountryPage
      ? countryConfig!.pageTitle
      : "AI Receptionist for Businesses | Human-Like Voice AI | Callacy";

    const updates = () => {
      const setMeta = (name: string, content: string, property = false) => {
        const attr = property ? "property" : "name";
        let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
        if (!el) {
          el = document.createElement("meta");
          el.setAttribute(attr, name);
          document.head.appendChild(el);
        }
        el.content = content;
      };

      const desc = isCountryPage
        ? countryConfig!.metaDescription
        : "Callacy AI receptionist handles business calls with human-like voice AI, helping teams automate conversations, capture opportunities, and stay available 24/7.";
      setMeta("description", desc);
      setMeta("og:title", isCountryPage ? countryConfig!.pageTitle : "Callacy AI – AI Phone Agents for Business | Call Automation Platform", true);
      setMeta("og:description", isCountryPage ? countryConfig!.ogDescription : "Automate inbound and outbound calls 24/7. Book appointments, qualify leads, and convert callers with AI that understands intent and takes real action — no scripts, no IVRs.", true);
      const canonicalUrl = countryConfig?.country === "us"
        ? "https://callacy.com"
        : `https://callacy.com/${countryConfig!.country}`;
      setMeta("og:url", canonicalUrl, true);
      setMeta("twitter:title", isCountryPage ? countryConfig!.pageTitle : "Callacy AI – AI Phone Agents for Business");
      setMeta("twitter:description", isCountryPage ? countryConfig!.metaDescription : "Automate inbound and outbound calls 24/7. Book appointments, qualify leads, and convert callers with AI that understands intent and takes action.");

      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;

      if (isCountryPage) {
        const existingHreflangs = document.querySelectorAll('link[rel="alternate"][hreflang]');
        existingHreflangs.forEach((el) => el.remove());

        const fragment = document.createDocumentFragment();
        ALL_COUNTRY_CODES.forEach((code) => {
          const link = document.createElement("link");
          link.rel = "alternate";
          link.hreflang = COUNTRY_CONFIGS[code].currency === "GBP" ? "en-GB"
            : COUNTRY_CONFIGS[code].currency === "AUD" ? "en-AU"
            : COUNTRY_CONFIGS[code].currency === "NZD" ? "en-NZ"
            : COUNTRY_CONFIGS[code].currency === "CAD" ? "en-CA"
            : "en-US";
          link.href = `https://callacy.com${COUNTRY_ROUTES[code]}`;
          fragment.appendChild(link);
        });
        const xDefault = document.createElement("link");
        xDefault.rel = "alternate";
        xDefault.hreflang = "x-default";
        xDefault.href = "https://callacy.com/";
        fragment.appendChild(xDefault);
        document.head.appendChild(fragment);
      }

      const faqItems = isUS ? USFAQ_ITEMS : FAQ_ITEMS;
      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      };
      const existingFaqScript = document.getElementById("faq-schema");
      if (existingFaqScript) existingFaqScript.remove();
      const faqScript = document.createElement("script");
      faqScript.id = "faq-schema";
      faqScript.type = "application/ld+json";
      faqScript.textContent = JSON.stringify(faqSchema);
      document.head.appendChild(faqScript);
    };

    requestAnimationFrame(updates);

    return () => {
      const s = document.getElementById("faq-schema");
      if (s) s.remove();
    };
  }, []);

  useEffect(() => {
    let lockCount = 0;
    const applyLock = () => { document.body.style.overscrollBehavior = "none"; };
    const removeLock = () => { document.body.style.overscrollBehavior = ""; };
    const onLock = () => { lockCount++; applyLock(); };
    const onUnlock = () => { lockCount = Math.max(0, lockCount - 1); if (lockCount === 0) removeLock(); };
    window.addEventListener("callacy:scrollLock", onLock);
    window.addEventListener("callacy:scrollUnlock", onUnlock);
    return () => {
      window.removeEventListener("callacy:scrollLock", onLock);
      window.removeEventListener("callacy:scrollUnlock", onUnlock);
      removeLock();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <PublicHeader countryconfig={countryConfig} />
      <div className="w-full">
        <HeroComponent
          onBuildWebsite={(url) => {
            if (vibeBuilderRef.current) {
              vibeBuilderRef.current.open(url);
            } else {
              pendingVibeUrlRef.current = url;
              setVibeBuilderMounted(true);
            }
          }}
          countryConfig={countryConfig}
          eyebrow={isUS ? "Our AI receptionist is always Ready" : undefined}
          headline={isUS ? "The AI Receptionist That Answers Every Call Like a Human" : undefined}
          description={isUS ? "Callacy is an affordable AI receptionist and virtual answering service that picks up every business call in a natural human voice, books appointments, and runs on autopilot." : undefined}
        />
      </div>

      {/* Sections + framer-motion load only AFTER the hero has painted */}
      {sectionsReady && (
        <Suspense fallback={null}>
          <MotionProvider>
            <main id="main-content">
              <DemoSection
                countryConfig={countryConfig}
                demoRef={demoRef}
                customAgent={customAgent}
                vibeBuilderRef={vibeBuilderRef}
              />
              <FeaturesSection isUS={isUS} />
              <NLWorkflowSection isUS={isUS} />
              <WorkflowsSection isUS={isUS} />
              <HowItWorksSection isUS={isUS} />
              <IndustriesSection isUS={isUS} />
              <PricingSection isUS={isUS} countryConfig={countryConfig} pricing={pricing} />
              <TestimonialsSection isUS={isUS} />
              <FAQSection
                isUS={isUS}
                activeFaqCategory={activeFaqCategory}
                setActiveFaqCategory={setActiveFaqCategory}
              />
              <CTASection isUS={isUS} email={email} setEmail={setEmail} />
            </main>
            <PublicFooter />
          </MotionProvider>
        </Suspense>
      )}

      {vibeBuilderMounted && (
        <Suspense fallback={null}>
          <VibeBuilderWidgetDemo
            ref={vibeBuilderRef}
            onCallAgent={(demoToken, agentName) => {
              setCustomAgent({ demoToken, agentName });
              setTimeout(() => {
                document.getElementById("demo-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 200);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
