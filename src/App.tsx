import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { PromoPopupController } from "@/components/promo-popup";
import { CookieConsentBanner } from "@/components/cookie-consent";
import { COUNTRY_CONFIGS } from "@/lib/country-pricing";
import Landing from "@/pages/landing";
import PricingPage from "@/pages/pricing";
import AboutPage from "@/pages/about";
import CareersPage from "@/pages/careers";
import ContactPage from "@/pages/contact";
import PrivacyPage from "@/pages/privacy";
import TermsPage from "@/pages/terms";
import SecurityPage from "@/pages/security";
import GDPRPage from "@/pages/gdpr";
import CookiesPage from "@/pages/cookies";
import DocsPage from "@/pages/docs";
import Blog from "@/pages/blog";
import VoiceWorkflowAutomation from "@/pages/voice-workflow-automation";
import MissedCallAutomation from "@/pages/missed-call-automation";
import WhiteLabelAiCalling from "@/pages/white-label-ai-calling";
import CallacyVsRetellAI from "@/pages/blog/callacy-vs-retell-ai";
import CallacyVsBlandAI from "@/pages/blog/callacy-vs-bland-ai";
import CallacyVsVapi from "@/pages/blog/callacy-vs-vapi";
import CallacyVsSynthflow from "@/pages/blog/callacy-vs-synthflow";
import AIPhoneAgentForTradies from "@/pages/blog/ai-phone-agent-for-tradies";
import AIPhoneAgentForHealthcare from "@/pages/blog/ai-phone-agent-for-healthcare";
import AIPhoneAgentForLawFirms from "@/pages/blog/ai-phone-agent-for-law-firms";
import AIPhoneAgentForEcommerce from "@/pages/blog/ai-phone-agent-for-ecommerce";
import AICallEscalation from "@/pages/blog/ai-call-escalation";
import HumanTakeover from "@/pages/blog/human-takeover";
import VoiceBasedAutomation from "@/pages/blog/voice-based-automation";
import WhiteLabelCalling from "@/pages/blog/white-label-calling";
import AICallRouting from "@/pages/blog/ai-call-routing";
import AppointmentSchedulingAI from "@/pages/blog/appointment-scheduling-ai";
import LiveHumanCallJumpIn from "@/pages/blog/live-human-call-jump-in";
import SmartVoicemailFallback from "@/pages/blog/smart-voicemail-fallback";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-8">Page not found</p>
      <a href="/" className="text-primary underline">
        Return home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Switch>
        <Route path="/">{() => <Landing />}</Route>
        <Route path="/us">{() => <Landing countryConfig={COUNTRY_CONFIGS.us} />}</Route>
        <Route path="/uk">{() => <Landing countryConfig={COUNTRY_CONFIGS.uk} />}</Route>
        <Route path="/au">{() => <Landing countryConfig={COUNTRY_CONFIGS.au} />}</Route>
        <Route path="/nz">{() => <Landing countryConfig={COUNTRY_CONFIGS.nz} />}</Route>
        <Route path="/ca">{() => <Landing countryConfig={COUNTRY_CONFIGS.ca} />}</Route>
        <Route path="/pricing" component={PricingPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/careers" component={CareersPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/privacy" component={PrivacyPage} />
        <Route path="/terms" component={TermsPage} />
        <Route path="/security" component={SecurityPage} />
        <Route path="/gdpr" component={GDPRPage} />
        <Route path="/cookies" component={CookiesPage} />
        <Route path="/docs" component={DocsPage} />
        <Route path="/blog" component={Blog} />
        <Route
          path="/voice-workflow-automation"
          component={VoiceWorkflowAutomation}
        />
        <Route
          path="/missed-call-automation"
          component={MissedCallAutomation}
        />
        <Route path="/white-label-ai-calling" component={WhiteLabelAiCalling} />
        <Route
          path="/blog/callacy-vs-retell-ai"
          component={CallacyVsRetellAI}
        />
        <Route path="/blog/callacy-vs-bland-ai" component={CallacyVsBlandAI} />
        <Route path="/blog/callacy-vs-vapi" component={CallacyVsVapi} />
        <Route
          path="/blog/callacy-vs-synthflow"
          component={CallacyVsSynthflow}
        />
        <Route
          path="/blog/ai-phone-agent-for-tradies"
          component={AIPhoneAgentForTradies}
        />
        <Route
          path="/blog/ai-phone-agent-for-healthcare"
          component={AIPhoneAgentForHealthcare}
        />
        <Route
          path="/blog/ai-phone-agent-for-law-firms"
          component={AIPhoneAgentForLawFirms}
        />
        <Route
          path="/blog/ai-phone-agent-for-ecommerce"
          component={AIPhoneAgentForEcommerce}
        />
        <Route path="/blog/ai-call-escalation" component={AICallEscalation} />
        <Route path="/blog/human-takeover" component={HumanTakeover} />
        <Route
          path="/blog/voice-based-automation"
          component={VoiceBasedAutomation}
        />
        <Route path="/blog/white-label-calling" component={WhiteLabelCalling} />
        <Route path="/blog/ai-call-routing" component={AICallRouting} />
        <Route
          path="/blog/appointment-scheduling-ai"
          component={AppointmentSchedulingAI}
        />
        <Route
          path="/blog/live-human-call-jump-in"
          component={LiveHumanCallJumpIn}
        />
        <Route
          path="/blog/smart-voicemail-fallback"
          component={SmartVoicemailFallback}
        />
        <Route component={NotFound} />
      </Switch>
      <PromoPopupController />
      <CookieConsentBanner />
      <Toaster />
    </>
  );
}
