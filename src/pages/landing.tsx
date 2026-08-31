import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { type CountryPricingConfig, COUNTRY_CONFIGS, ALL_COUNTRY_CODES, COUNTRY_ROUTES } from "@/lib/country-pricing";
import { LazyMotion, domAnimation } from "framer-motion";
import type { ConversationDemoHandle } from "@/components/conversation-demo";
import type { VibeBuilderWidgetDemoHandle } from "@/components/vibe-builder-widget-demo";
import PublicHeader from "@/components/layout/public-header";
import HeroComponent from "@/components/Hero";
import PublicFooter from "@/components/layout/public-footer";
import { FAQ_ITEMS, USFAQ_ITEMS } from "@/components/landing/faqData";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

const DemoSection = lazy(() => import("@/components/landing/DemoSection"));
const ServiceShowcase = lazy(() => import("@/components/landing/ServiceShowcase"));
const VoicePickerSection = lazy(() => import("@/components/landing/VoicePickerSection"));
// const FeaturesSection = lazy(() => import("@/components/landing/FeaturesSection"));
// const NLWorkflowSection = lazy(() => import("@/components/landing/NLWorkflowSection"));
// const WorkflowsSection = lazy(() => import("@/components/landing/WorkflowsSection"));
// const HowItWorksSection = lazy(() => import("@/components/landing/HowItWorksSection"));
const IndustriesSection = lazy(() => import("@/components/landing/IndustriesSection"));
const PricingSection = lazy(() => import("@/components/landing/PricingSection"));
const TestimonialsSection = lazy(() => import("@/components/landing/TestimonialsSection"));
const FAQSection = lazy(() => import("@/components/landing/FAQSection"));
const CTASection = lazy(() => import("@/components/landing/CTASection"));
// const Dashboard=lazy(() => import("@/components/landing/Dashboard"));
const VibeBuilderWidgetDemo = lazy(() =>
  import("@/components/vibe-builder-widget-demo").then((m) => ({ default: m.VibeBuilderWidgetDemo }))
);

export default function Landing({ countryConfig }: { countryConfig?: CountryPricingConfig } = {}) {
  const [email, setEmail] = useState("");
  const [activeFaqCategory, setActiveFaqCategory] = useState(0);
  const demoRef = useRef<ConversationDemoHandle>(null);
  const vibeBuilderRef = useRef<VibeBuilderWidgetDemoHandle>(null);
  const [customAgent, setCustomAgent] = useState<{ demoToken: string; agentName: string } | null>(null);
  const shouldReduceAnimations = useShouldReduceAnimations();

  const pricing = countryConfig ?? COUNTRY_CONFIGS.us;
  // Content variant: AU has its own copy; every other market (us, nz, ca, uk)
  // uses the .com/US content. Pricing/currency stays per-country via `pricing`.
  const isUS = countryConfig?.country !== "au";

  useEffect(() => {
    const isCountryPage = !!countryConfig;

    document.title = isCountryPage
      ? countryConfig!.pageTitle
      : "AI Receptionist for Businesses | Human-Like Voice AI | Callacy";

    // Batch DOM operations to prevent forced reflows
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

      // Add only the hreflang for the current country page
      if (isCountryPage) {
        const existingHreflangs = document.querySelectorAll('link[rel="alternate"][hreflang]');
        existingHreflangs.forEach((el) => el.remove());

        const code = countryConfig!.country;
        const hreflangMap: Record<string, string> = {
          us: "en-US", uk: "en-GB", au: "en-AU", nz: "en-NZ", ca: "en-CA",
        };

        const fragment = document.createDocumentFragment();
        const link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = hreflangMap[code] ?? "en-US";
        link.href = `https://callacy.com${COUNTRY_ROUTES[code]}`;
        fragment.appendChild(link);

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
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      };
      const existingFaqScript = document.getElementById("faq-schema");
      if (existingFaqScript) existingFaqScript.remove();
      const faqScript = document.createElement("script");
      faqScript.id = "faq-schema";
      faqScript.type = "application/ld+json";
      faqScript.textContent = JSON.stringify(faqSchema);
      document.head.appendChild(faqScript);

      const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: isCountryPage
          ? countryConfig!.pageTitle
          : "AI Receptionist for Businesses | Human-Like Voice AI | Callacy",
        description: desc,
        url: canonicalUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
        datePublished: "2025-02-15",
        dateModified: "2026-07-02",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.7",
                reviewCount: "480",
                bestRating: "5",
                worstRating: "1",
              },
        author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
        publisher: {
          "@type": "Organization",
          name: "Callacy",
          url: "https://callacy.com",
          logo: { "@type": "ImageObject", url: "https://callacy.com/logo.webp" },
        },
        image: "https://callacy.com/logo.webp",
        inLanguage: isCountryPage
          ? ({ us: "en-US", uk: "en-GB", au: "en-AU", nz: "en-NZ", ca: "en-CA" } as Record<string, string>)[countryConfig!.country] ?? "en-US"
          : "en-US",
      };
      const existingArticleScript = document.getElementById("article-schema");
      if (existingArticleScript) existingArticleScript.remove();
      const articleScript = document.createElement("script");
      articleScript.id = "article-schema";
      articleScript.type = "application/ld+json";
      articleScript.textContent = JSON.stringify(articleSchema);
      document.head.appendChild(articleScript);

      // Entity graph for the .com US homepage only. /au renders this same
      // component, and these @ids are the canonical .com entities.
      const existingGraphScript = document.getElementById("graph-schema");
      if (existingGraphScript) existingGraphScript.remove();
      if (countryConfig?.country === "us") {
        const graphSchema = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://callacy.com/#organization",
              name: "Callacy",
              url: "https://callacy.com",
              logo: {
                "@type": "ImageObject",
                url: "https://callacy.com/logo.png",
              },
              description: desc,
              sameAs: [
                "https://www.linkedin.com/company/callacyai/",
                "https://x.com/callacyofficial",
                "https://www.facebook.com/share/1ADVJcQ5Ts/",
                "https://www.instagram.com/callacyofficial",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Service",
                email: "support@callacy.com",
                areaServed: "US",
                availableLanguage: ["English"],
              },
            },
            {
              "@type": "WebSite",
              "@id": "https://callacy.com/#website",
              url: "https://callacy.com",
              name: "Callacy",
              publisher: { "@id": "https://callacy.com/#organization" },
            },
            {
              "@type": "Product",
              name: "Callacy AI Receptionist",
              image: "https://callacy.com/logo.webp",
              description: desc,
              brand: { "@type": "Brand", name: "Callacy" },
            },
          ],
        };
        const graphScript = document.createElement("script");
        graphScript.id = "graph-schema";
        graphScript.type = "application/ld+json";
        graphScript.textContent = JSON.stringify(graphSchema);
        document.head.appendChild(graphScript);
      }
    };

    requestAnimationFrame(updates);

    return () => {
      const s = document.getElementById("faq-schema");
      if (s) s.remove();
      const a = document.getElementById("article-schema");
      if (a) a.remove();
      const g = document.getElementById("graph-schema");
      if (g) g.remove();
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
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <PublicHeader countryconfig={countryConfig} />
        <div className="w-full">
          <HeroComponent
            onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
            countryConfig={countryConfig}
            customDemoToken={customAgent?.demoToken}

            eyebrow={isUS ? "The Complete AI Communication Platform" : undefined}
            headline={isUS ? "Forget Hiring a Receptionist. Get a Complete Front Desk!" : undefined}
            description={isUS ? "Callacy doesn't just answer calls, it runs your entire front office. It books jobs, sends quotes and invoices, transfers calls to staff members, allocates bookings, follows up with customers, automates custom workflows, and runs campaigns 24/7." : undefined}
          />
        </div>

      
          <>
            <Suspense fallback={null}>
              <main id="main-content">
                <ServiceShowcase />
                <VoicePickerSection
                  isUS={isUS}
                  onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
                />
                {/* <DemoSection
                  countryConfig={countryConfig}
                  demoRef={demoRef}
                  customAgent={customAgent}
                  vibeBuilderRef={vibeBuilderRef}
                  isUS={isUS}
                /> */}
                {/* <Dashboard/> */}
                {/* <FeaturesSection isUS={isUS} />
                <NLWorkflowSection isUS={isUS} />
                <WorkflowsSection isUS={isUS} />
                <HowItWorksSection isUS={isUS} /> */}
                <IndustriesSection isUS={isUS} />
                <TestimonialsSection isUS={isUS} />
                {/* <PricingSection isUS={isUS} countryConfig={countryConfig} pricing={pricing} /> */}
                <FAQSection
                  isUS={isUS}
                  activeFaqCategory={activeFaqCategory}
                  setActiveFaqCategory={setActiveFaqCategory}
                />
                <CTASection isUS={isUS} email={email} setEmail={setEmail} />
              </main>

              <PublicFooter />
            </Suspense>

            <Suspense fallback={null}>
              <VibeBuilderWidgetDemo
                ref={vibeBuilderRef}
                onCallAgent={(demoToken, agentName) => {
                  setCustomAgent({ demoToken, agentName });
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }, 200);
                }}
              />
            </Suspense>
          </>
        
      </div>
    </LazyMotion>
  );
}
