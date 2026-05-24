import { lazy, Suspense } from "react";
import type { RefObject } from "react";
import type { CountryPricingConfig } from "@/lib/country-pricing";
import type { ConversationDemoHandle } from "@/components/conversation-demo";
import type { VibeBuilderWidgetDemoHandle } from "@/components/vibe-builder-widget-demo";

const ConversationDemo = lazy(() =>
  import("@/components/conversation-demo").then((m) => ({ default: m.ConversationDemo }))
);

interface Props {
  countryConfig?: CountryPricingConfig;
  demoRef: RefObject<ConversationDemoHandle>;
  customAgent: { demoToken: string; agentName: string } | null;
  vibeBuilderRef: RefObject<VibeBuilderWidgetDemoHandle>;
}

export default function DemoSection({ countryConfig, demoRef, customAgent, vibeBuilderRef }: Props) {
  return (
    <section
      id="hero"
      aria-label="Callacy AI – AI Phone Agent Platform for Business"
      className="relative flex items-center justify-center pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-700/10 via-red-800/5 to-background" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div id="demo-section" className="w-full">
          <Suspense fallback={<div className="w-full rounded-2xl bg-gray-100" />}>
            <ConversationDemo
              countryConfig={countryConfig}
              ref={demoRef}
              onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
              customDemoToken={customAgent?.demoToken}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
