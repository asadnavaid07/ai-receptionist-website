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
  isUS : boolean;
  isUK?: boolean;
}

export default function DemoSection({ countryConfig, demoRef, customAgent, vibeBuilderRef,isUS, isUK = false }: Props) {
  return (
    <section
      id="hero"
      aria-label="Callacy AI – AI Phone Agent Platform for Business"
      className="relative flex items-center justify-center md:pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-background " />
      <div className="relative z-10 w-full  mx-auto px-4 sm:px-6 lg:px-0 text-center">
        <div id="demo-section" className="w-full ">
          <Suspense fallback={<div className="w-full rounded-2xl bg-gray-100" />}>
            <ConversationDemo
              countryConfig={countryConfig}
              ref={demoRef}
              isUS={isUS}
              isUK={isUK}
              onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
              customDemoToken={customAgent?.demoToken}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
