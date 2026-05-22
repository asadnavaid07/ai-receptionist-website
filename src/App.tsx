import { lazy, Suspense, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
const PromoPopupController = lazy(() => import("@/components/promo-popup").then(m => ({ default: m.PromoPopupController })));
const CookieConsentBanner = lazy(() => import("@/components/cookie-consent").then(m => ({ default: m.CookieConsentBanner })));
import { COUNTRY_CONFIGS } from "@/lib/country-pricing";
import Landing from "@/pages/landing";

const PricingPage               = lazy(() => import("@/pages/pricing"));
const AboutPage                 = lazy(() => import("@/pages/about"));
const CareersPage               = lazy(() => import("@/pages/careers"));
const ContactPage               = lazy(() => import("@/pages/contact"));
const PrivacyPage               = lazy(() => import("@/pages/privacy"));
const TermsPage                 = lazy(() => import("@/pages/terms"));
const USTermsPage                 = lazy(() => import("@/pages/usterms"));
const SecurityPage              = lazy(() => import("@/pages/security"));
const GDPRPage                  = lazy(() => import("@/pages/gdpr"));
const CookiesPage               = lazy(() => import("@/pages/cookies"));
const DocsPage                  = lazy(() => import("@/pages/docs"));
const Blog                      = lazy(() => import("@/pages/blog"));

const IndustriesPage             = lazy(() => import("@/pages/industries"));
const HealthcareIndustryPage      = lazy(() => import("@/pages/industries/healthcare"));
const NewLandingPage             = lazy(() => import("@/pages/ServicesType"));
const SolutionPage                = lazy(() => import("@/pages/Solution"));
const AIPhoneAnsweringPage        = lazy(() => import("@/pages/solutions/ai-phone-answering"));
// const CallacyVsRetellAI         = lazy(() => import("@/pages/blog/callacy-vs-retell-ai"));
// const CallacyVsBlandAI          = lazy(() => import("@/pages/blog/callacy-vs-bland-ai"));
// const CallacyVsVapi             = lazy(() => import("@/pages/blog/callacy-vs-vapi"));
// const CallacyVsSynthflow        = lazy(() => import("@/pages/blog/callacy-vs-synthflow"));
// const AIPhoneAgentForTradies    = lazy(() => import("@/pages/blog/ai-phone-agent-for-tradies"));
// const AIPhoneAgentForHealthcare = lazy(() => import("@/pages/blog/ai-phone-agent-for-healthcare"));
// const AIPhoneAgentForLawFirms   = lazy(() => import("@/pages/blog/ai-phone-agent-for-law-firms"));
// const AIPhoneAgentForEcommerce  = lazy(() => import("@/pages/blog/ai-phone-agent-for-ecommerce"));
// const AICallEscalation          = lazy(() => import("@/pages/blog/ai-call-escalation"));
// const HumanTakeover             = lazy(() => import("@/pages/blog/human-takeover"));
// const VoiceBasedAutomation      = lazy(() => import("@/pages/blog/voice-based-automation"));
// const WhiteLabelCalling         = lazy(() => import("@/pages/blog/white-label-calling"));
// const AICallRouting             = lazy(() => import("@/pages/blog/ai-call-routing"));
// const AppointmentSchedulingAI   = lazy(() => import("@/pages/blog/appointment-scheduling-ai"));
// const LiveHumanCallJumpIn       = lazy(() => import("@/pages/blog/live-human-call-jump-in"));
// const SmartVoicemailFallback    = lazy(() => import("@/pages/blog/smart-voicemail-fallback"));
const TheAnatomyOfAIPhoneAgent  = lazy(() => import("@/pages/blog/the-anatomy-of-an-ai-phone-agent"));
const HowAIPhoneAgentsHandleMultipleCalls = lazy(() => import("@/pages/blog/how-ai-phone-agents-handle-multiple-calls"));
// const AIReceptionist = lazy(() => import("@/pages/blog/ai-receptionist"));
const StopOutboundCallsSpam = lazy(() => import("@/pages/blog/stop-outbound-calls-spam-ai-phone-agents"));
const AgenticAIHandlingCalls = lazy(() => import("@/pages/blog/agentic-ai-handling-calls-without-human-help"));
const AIPhoneAgentsUltimateGuide = lazy(() => import("@/pages/blog/ai-phone-agents-ultimate-guide-scaling-business-calls"));
const AIReceptionistsVsHumanEmployees = lazy(() => import("@/pages/blog/ai-receptionists-vs-human-employees-business-growth"));
const HealthcareLegalRealEstateAutomateAppointments = lazy(() => import("@/pages/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai"));
const TypesOfAIAgentsAndHowToChoose = lazy(() => import("@/pages/blog/types-of-ai-agents-and-how-to-choose"));
const HowVoiceAIPowersSmarterCallManagementForReceptionists = lazy(() => import("@/pages/blog/how-voice-ai-powers-smarter-call-management-for-receptionists"));
const FiftyKCustomBuildOr97WhiteLabel = lazy(() => import("@/pages/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies"));
const AIAgentsInModernCustomerSupport = lazy(() => import("@/pages/blog/ai-agents-in-modern-customer-support"));
const AICallMonitoringQualityCallAutomationPlatforms = lazy(() => import("@/pages/blog/ai-call-monitoring-quality-call-automation-platforms"));
const CallacyAIIntelligentPhoneWorkflows = lazy(() => import("@/pages/blog/callacy-ai-intelligent-phone-workflows"));
const TheUltimateWhiteLabelVoiceAIChecklist = lazy(() => import("@/pages/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026"));
const HowToSellAIVoiceAgents = lazy(() => import("@/pages/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook"));
const AnsweringServiceCostVsAIPhoneAgents = lazy(() => import("@/pages/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared"));
const TraditionalSystemsVsCallacyAI = lazy(() => import("@/pages/blog/traditional-systems-vs-callacy-ai-solutions"));
const HowToBuildAIReceptionists = lazy(() => import("@/pages/blog/how-to-build-ai-receptionists"));
const HowAIReceptionistsHelpHospitals = lazy(() => import("@/pages/blog/how-ai-receptionists-help-hospitals-urgent-care-centers"));
const ServicesType = lazy(() => import("@/pages/ServicesType"));
const RealEsate = lazy(() => import("@/pages/industries/realstate"));
const Automotive =lazy(()=>import("@/pages/industries/automotive"));
const HowtoLearnAIWorkflowAutomation=lazy(()=>import("@/pages/blog/how-to-learn-ai-workflow-automation.tsx"))
const BestAIReceptionistForSmallBusiness = lazy(() => import("@/pages/blog/best-ai-receptionist-for-small-business"))
const BestAIPhoneAnsweringService = lazy(() => import("@/pages/blog/best-ai-phone-answering-service"))
const WhatIsAnAIVoiceAgent = lazy(() => import("@/pages/blog/what-is-an-ai-voice-agent"))
const BestAIPhoneCallAgentWithBackgroundNoise = lazy(() => import("@/pages/blog/best-ai-phone-call-agent-with-background-noise"))
const WhatIsAIPoweredSchedulingSoftware = lazy(() => import("@/pages/blog/what-is-ai-powered-scheduling-software"))
const FiveDisadvantagesOfAI = lazy(() => import("@/pages/blog/5-disadvantages-of-ai"))
const TopRatedAIOutboundCallingSoftware = lazy(() => import("@/pages/blog/top-rated-ai-outbound-calling-software-for-business"))
const AICallAutomationInAustralia = lazy(() => import("@/pages/blog/ai-call-automation-in-australia"))
const BestAIPhoneAgentServicesForSmallBusinesses = lazy(() => import("@/pages/blog/best-ai-phone-agent-services-for-small-businesses"))
const BestAIReceptionistServicesInMelbourne = lazy(() => import("@/pages/blog/best-ai-receptionist-services-in-melbourne"))
const TopAIReceptionistSydney = lazy(() => import("@/pages/blog/top-ai-receptionist-sydney"))
const WhatIsTheBestAIAnsweringService = lazy(() => import("@/pages/blog/what-is-the-best-ai-answering-service"))
const USBestAIPhoneAnsweringService = lazy(() => import("@/pages/blog/us-best-ai-phone-answering-service"))
const USBestAIReceptionistSmallBusiness = lazy(() => import("@/pages/blog/us-best-ai-receptionist-small-business"))
const USHowToBuildAIVoiceAgent = lazy(() => import("@/pages/blog/us-how-to-build-ai-voice-agent"))
const USWhatAreTheBestAIVoiceAgents = lazy(() => import("@/pages/blog/us-what-are-the-best-ai-voice-agents"))
const usElectrician = lazy(() => import("@/pages/usindustries/electrician"))
const usrealestate = lazy(() => import("@/pages/usindustries/realestate"));
const ushealthcare = lazy(() => import("@/pages/usindustries/healthcare"));
const usplumbing = lazy(() => import("@/pages/usindustries/plumbing"));
const uslaw = lazy(() => import("@/pages/usindustries/LawFirms"));
const usHavc = lazy(() => import("@/pages/usindustries/Hvac"));
const usEducation = lazy(() => import("@/pages/usindustries/education"));
const usBlog = lazy(() => import("@/pages/usblog"));
const resturant = lazy(() => import("@/pages/usindustries/Restaurants"));
const locksmith =lazy(()=>import("@/pages/usindustries/Locksmith"));
const uscontactus = lazy(()=>import("@/pages/uscontact"));
const usaboutus = lazy(()=>import("@/pages/usabout"));
const usgdpr=lazy(()=>import("@/pages/usgdpr"));
const ussecurity=lazy(()=>import("@/pages/ussecurity"));
const uscookies=lazy(()=>import("@/pages/uscookies"));
const usprivacy=lazy(()=>import("@/pages/privacyus"));
const ussolutions=lazy(()=>import("@/pages/ussolutions"));
const usauto =lazy(()=>import("@/pages/usindustries/Automotive"));
const usspa=lazy(()=>import("@/pages/usindustries/salon"));
const uselectrician=lazy(()=>import("@/pages/usindustries/electrician"));
const USAIPhoneAnsweringPage=lazy(()=>import("@/pages/ussolutions/ai-phone-answering"));
const UsAIOutboundPage=lazy(()=>import("@/pages/ussolutions/ai-outbound-calling"));
const UsAIAppointmentBookingPage=lazy(()=>import("@/pages/ussolutions/ai-appointment-booking"));
const uslead=lazy(()=>import("@/pages/ussolutions/ai-lead-qualification"));
const uscustomer=lazy(()=>import("@/pages/ussolutions/ai-customer-support"));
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

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  );
}

function GeoRedirect() {
  const [location, navigate] = useLocation();

  useEffect(() => {
    // Only redirect on the root page; skip if already on any country or subpage route
    if (location !== "/") return;

    const cached = sessionStorage.getItem("callacy_geo");
    if (cached) {
      if (cached === "US") navigate("/us", { replace: true });
      return;
    }

    fetch("https://ipapi.co/country/", { signal: AbortSignal.timeout(3000) })
      .then((r) => r.text())
      .then((country) => {
        const code = country.trim();
        sessionStorage.setItem("callacy_geo", code);
        if (code === "US") navigate("/us", { replace: true });
      })
      .catch(() => { /* silently fail — show default page */ });
  }, [location, navigate]);

  return null;
}

export default function App() {
  return (
    <>
      <GeoRedirect />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/">{() => <Landing countryConfig={COUNTRY_CONFIGS.au} />}</Route>
          <Route path="/us">{() => <Landing countryConfig={COUNTRY_CONFIGS.us} />}</Route>
          <Route path="/uk">{() => <Landing countryConfig={COUNTRY_CONFIGS.uk} />}</Route>
          <Route path="/au">{() => <Landing countryConfig={COUNTRY_CONFIGS.au} />}</Route>
          <Route path="/nz">{() => <Landing countryConfig={COUNTRY_CONFIGS.nz} />}</Route>
          <Route path="/ca">{() => <Landing countryConfig={COUNTRY_CONFIGS.ca} />}</Route>
            <Route path="pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.au} />}</Route>
          <Route path="pricing/au">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.au} />}</Route>
            <Route path="/us/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.us} />}</Route>
              <Route path="pricing/uk">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.uk} />}</Route>
                <Route path="pricing/nz">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.nz} />}</Route>
                  <Route path="pricing/ca">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.ca} />}</Route>
          {/* <Route path="/pricing" component={PricingPage} /> */}
            {/* <Route path="/ca">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.ca} />}</Route> */}
          <Route path="/about" component={AboutPage} />
           <Route path="/us/about" component={usaboutus} />
            <Route path="/us/contact-us" component={uscontactus} />
          <Route path="/careers" component={CareersPage} />
          <Route path="/contact" component={ContactPage} />
            <Route path="/us/privacy" component={usprivacy} />
            <Route path="/us/security" component={ussecurity} />
            <Route path="/us/gdpr" component={usgdpr} />
            <Route path="/us/cookies" component={uscookies} />
          <Route path="/terms" component={TermsPage} />
          <Route path="/security" component={SecurityPage} />
          <Route path="/gdpr" component={GDPRPage} />
          <Route path="/cookies" component={CookiesPage} />
          <Route path="/docs" component={DocsPage} />
          <Route path="/us/docs" component={DocsPage} />
          <Route path="/blog" component={Blog} />
              <Route path="/us/blog" component={usBlog} />
          {/* <Route path="/new-landing" component={NewLanding} /> */}
          <Route path="/solutions" component={SolutionPage} />
        <Route path="/us/solutions/ai-phone-answering" component={USAIPhoneAnsweringPage} />
        <Route path="/us/solutions/ai-outbound-calling" component={UsAIOutboundPage} />
        <Route path="/us/solutions/ai-appointment-booking" component={UsAIAppointmentBookingPage} />
                <Route path="/us/solutions/ai-lead-qualification" component={uslead} />
                <Route path="/us/solutions/ai-customer-support" component={uscustomer} />
          <Route path="/us/solutions/:slug" component={ussolutions} />
<Route path="/solutions/:slug" component={AIPhoneAnsweringPage} />
          <Route path="/industries" component={IndustriesPage} />

          <Route path="/industries/us" component={IndustriesPage} />
          <Route path="/industries/healthcare" component={HealthcareIndustryPage} />
            <Route path="/us/industries/healthcare" component={ushealthcare} />
             <Route path="/us/industries/education" component={usEducation} />
              <Route path="/us/industries/plumbing" component={usplumbing} />
                <Route path="/us/industries/real-estate" component={usrealestate} />
                 <Route path="/us/industries/hvac" component={usHavc } />
                      <Route path="/us/industries/law-firm" component={uslaw} />
                      <Route path="/us/industries/resturant" component={resturant} />
                      <Route path="/us/industries/automotive" component={usauto} />
                      <Route path="/us/industries/salon-and-spa" component={usspa} />
                          <Route path="/us/industries/electrician" component={uselectrician} />

                                            <Route path="/us/industries/locksmith" component={locksmith} />
          <Route path="/industry/:slug" component={ServicesType} />
            <Route path="/us/industry/:slug" component={ServicesType} />
            <Route path='/us/terms' component={USTermsPage} />
          {/* <Route path="/blog/callacy-vs-retell-ai" component={CallacyVsRetellAI} />
          <Route path="/blog/callacy-vs-bland-ai" component={CallacyVsBlandAI} />
          <Route path="/blog/callacy-vs-vapi" component={CallacyVsVapi} />
          <Route path="/blog/callacy-vs-synthflow" component={CallacyVsSynthflow} />
          <Route path="/blog/ai-phone-agent-for-tradies" component={AIPhoneAgentForTradies} />
          <Route path="/blog/ai-phone-agent-for-healthcare" component={AIPhoneAgentForHealthcare} />
          <Route path="/blog/ai-phone-agent-for-law-firms" component={AIPhoneAgentForLawFirms} />
          <Route path="/blog/ai-phone-agent-for-ecommerce" component={AIPhoneAgentForEcommerce} />
          <Route path="/blog/ai-call-escalation" component={AICallEscalation} />
          <Route path="/blog/human-takeover" component={HumanTakeover} />
          <Route path="/blog/voice-based-automation" component={VoiceBasedAutomation} />
          <Route path="/blog/white-label-calling" component={WhiteLabelCalling} /> */}
          {/* <Route path="/blog/ai-call-routing" component={AICallRouting} />
          <Route path="/blog/appointment-scheduling-ai" component={AppointmentSchedulingAI} />
          <Route path="/blog/live-human-call-jump-in" component={LiveHumanCallJumpIn} /> */}
          {/* <Route path="/blog/smart-voicemail-fallback" component={SmartVoicemailFallback} /> */}
          <Route path="/blog/the-anatomy-of-an-ai-phone-agent" component={TheAnatomyOfAIPhoneAgent} />
          <Route path="/blog/how-ai-phone-agents-handle-multiple-calls" component={HowAIPhoneAgentsHandleMultipleCalls} />
          {/* <Route path="/blog/ai-receptionist" component={AIReceptionist} /> */}
          <Route path="/blog/stop-outbound-calls-spam-ai-phone-agents" component={StopOutboundCallsSpam} />
          <Route path="/blog/agentic-ai-handling-calls-without-human-help" component={AgenticAIHandlingCalls} />
          <Route path="/blog/ai-phone-agents-ultimate-guide-scaling-business-calls" component={AIPhoneAgentsUltimateGuide} />
          <Route path="/blog/ai-receptionists-vs-human-employees-business-growth" component={AIReceptionistsVsHumanEmployees} />
          <Route path="/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai" component={HealthcareLegalRealEstateAutomateAppointments} />
          <Route path="/blog/types-of-ai-agents-and-how-to-choose" component={TypesOfAIAgentsAndHowToChoose} />
          <Route path="/blog/how-voice-ai-powers-smarter-call-management-for-receptionists" component={HowVoiceAIPowersSmarterCallManagementForReceptionists} />
          <Route path="/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies" component={FiftyKCustomBuildOr97WhiteLabel} />
          <Route path="/blog/ai-agents-in-modern-customer-support" component={AIAgentsInModernCustomerSupport} />
          <Route path="/blog/ai-call-monitoring-quality-call-automation-platforms" component={AICallMonitoringQualityCallAutomationPlatforms} />
          <Route path="/blog/callacy-ai-intelligent-phone-workflows" component={CallacyAIIntelligentPhoneWorkflows} />
          <Route path="/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026" component={TheUltimateWhiteLabelVoiceAIChecklist} />
          <Route path="/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook" component={HowToSellAIVoiceAgents} />
          <Route path="/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared" component={AnsweringServiceCostVsAIPhoneAgents} />
          <Route path="/blog/traditional-systems-vs-callacy-ai-solutions" component={TraditionalSystemsVsCallacyAI} />
          <Route path="/blog/how-to-build-ai-receptionists" component={HowToBuildAIReceptionists} />
          <Route path="/blog/how-ai-receptionists-help-hospitals-urgent-care-centers" component={HowAIReceptionistsHelpHospitals} />
          <Route path="/blog/how-to-learn-ai-workflow-automation" component={HowtoLearnAIWorkflowAutomation}/>
          <Route path="/blog/best-ai-receptionist-for-small-business" component={BestAIReceptionistForSmallBusiness} />
          <Route path="/blog/best-ai-phone-answering-service" component={BestAIPhoneAnsweringService} />
          <Route path="/blog/what-is-an-ai-voice-agent" component={WhatIsAnAIVoiceAgent} />
          <Route path="/us/blog/best-ai-phone-call-agent-with-background-noise" component={BestAIPhoneCallAgentWithBackgroundNoise} />
          <Route path="/blog/what-is-ai-powered-scheduling-software" component={WhatIsAIPoweredSchedulingSoftware} />
          <Route path="/us/blog/5-disadvantages-of-ai" component={FiveDisadvantagesOfAI} />
          <Route path="/us/blog/top-rated-ai-outbound-calling-software-for-business" component={TopRatedAIOutboundCallingSoftware} />
          <Route path="/blog/ai-call-automation-in-australia" component={AICallAutomationInAustralia} />
          <Route path="/us/blog/top-rated-ai-outbound-calling-software-for-business" component={TopRatedAIOutboundCallingSoftware} />
          <Route path="/blog/best-ai-phone-agent-services-for-small-businesses" component={BestAIPhoneAgentServicesForSmallBusinesses} />
          <Route path="/blog/best-ai-receptionist-services-in-melbourne" component={BestAIReceptionistServicesInMelbourne} />
          <Route path="/blog/top-ai-receptionist-sydney" component={TopAIReceptionistSydney} />
          <Route path="/us/blog/what-is-the-best-ai-answering-service" component={WhatIsTheBestAIAnsweringService} />
          <Route path="/us/blog/best-ai-phone-answering-service" component={USBestAIPhoneAnsweringService} />
          <Route path="/us/blog/best-ai-receptionist-small-business-in-2026" component={USBestAIReceptionistSmallBusiness} />
          <Route path="/us/blog/how-to-build-ai-voice-agent" component={USHowToBuildAIVoiceAgent} />
          <Route path="/us/blog/what-are-the-best-ai-voice-agents" component={USWhatAreTheBestAIVoiceAgents} />
          <Route path="/us/industries/electrician" component={usElectrician} />
           {/* Industries */}
           <Route path="/industries/healthcare" component={HealthcareIndustryPage} />
          <Route path="/industries/real-estate" component={RealEsate} />
           <Route path="/industries/automotive" component={Automotive} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
      <Suspense fallback={null}><PromoPopupController /></Suspense>
      <Suspense fallback={null}><CookieConsentBanner /></Suspense>
      <Toaster />
    </>
  );
}
