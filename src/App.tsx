import { lazy, Suspense, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";

const PromoPopupController = lazy(() => import("@/components/promo-popup").then(m => ({ default: m.PromoPopupController })));
const CookieConsentBanner = lazy(() => import("@/components/cookie-consent").then(m => ({ default: m.CookieConsentBanner })));
import { COUNTRY_CONFIGS } from "@/lib/country-pricing";
const Landing = lazy(() => import("@/pages/landing"));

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
const usindustries = lazy(() => import("@/pages/usindustries"));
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
const financial = lazy(() => import("@/pages/industries/financial"));
const Automotive =lazy(()=>import("@/pages/industries/automotive"));
const Legal=lazy(()=>import("@/pages/industries/legal"));
const HowtoLearnAIWorkflowAutomation=lazy(()=>import("@/pages/blog/how-to-learn-ai-workflow-automation.tsx"))
const BestAIReceptionistForSmallBusiness = lazy(() => import("@/pages/blog/best-ai-receptionist-for-small-business"))
const BestAIReceptionistForLawFirms = lazy(() => import("@/pages/blog/best-ai-receptionist-for-law-firms"))
const HowToChooseBestAIReceptionistForHomeServices = lazy(() => import("@/pages/blog/how-to-choose-the-best-ai-receptionist-for-home-services"))
const TopAIReceptionistSoftwareForHRDepartments = lazy(() => import("@/pages/blog/top-ai-receptionist-software-for-hr-departments"))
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
const HowAIReceptionistsWorkAustralia = lazy(() => import("@/pages/blog/how-ai-receptionists-work-australia"))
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
const usworkflow=lazy(()=>import("@/pages/ussolutions/ai-workflow-automation"));
const uscrm =lazy(()=>import("@/pages/ussolutions/ai-crm-platform"));
const uscallcenter=lazy(()=>import("@/pages/ussolutions/ai-call-center"));
const uscallagent =lazy(()=>import("@/pages/ussolutions/ai-custom-agents"));
const aublogbestaiforbusinessintegrationaustralia = lazy(()=>import("@/pages/blog/best-ai-for-business-integration-australia"));
const  aicommunication=lazy(()=>import("@/pages/ussolutions/ai-communication-platform"));
const aubloghowaireceptionistsworkaustralia = lazy(()=>import("@/pages/blog/best-ai-appointment-booking-healthcare"));
const BestAISchedulingAssistants = lazy(() => import("@/pages/blog/best-ai-scheduling-assistants"));
const BestAIAgentForCustomerService = lazy(() => import("@/pages/blog/best-ai-agent-for-customer-service"));
const TopAIVoiceSolutionsAustralia = lazy(() => import("@/pages/blog/top-ai-voice-solutions-for-customer-service-australia"));
const BestAIReceptionistForRealEstateAgents = lazy(() => import("@/pages/blog/best-ai-receptionist-for-real-estate-agents"));
const BestAISolutionsForHospitality = lazy(() => import("@/pages/blog/best-ai-solutions-for-hospitality"));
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

function CanonicalManager() {
  const [location] = useLocation();
  useEffect(() => {
    const url = `https://callacy.com${location}`;
    let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!el) { el = document.createElement("link"); el.setAttribute("rel", "canonical"); document.head.appendChild(el); }
    el.setAttribute("href", url);
  }, [location]);
  return null;
}

export default function App() {
  return (
    <>
      <CanonicalManager />
      <GeoRedirect />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/">{() => <Landing countryConfig={COUNTRY_CONFIGS.us} />}</Route>
          {/* <Route path="/us">{() => <Landing countryConfig={COUNTRY_CONFIGS.us} />}</Route> */}
          <Route path="/uk">{() => <Landing countryConfig={COUNTRY_CONFIGS.uk} />}</Route>
          <Route path="/au">{() => <Landing countryConfig={COUNTRY_CONFIGS.au} />}</Route>
          <Route path="/nz">{() => <Landing countryConfig={COUNTRY_CONFIGS.nz} />}</Route>
          <Route path="/ca">{() => <Landing countryConfig={COUNTRY_CONFIGS.ca} />}</Route>
            <Route path="pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.us} />}</Route>
          <Route path="au/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.au} />}</Route>
            <Route path="/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.us} />}</Route>
              <Route path="pricing/uk">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.uk} />}</Route>
                <Route path="pricing/nz">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.nz} />}</Route>
                  <Route path="pricing/ca">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.ca} />}</Route>
          {/* <Route path="/pricing" component={PricingPage} /> */}
            {/* <Route path="/ca">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.ca} />}</Route> */}
          <Route path="/au/about" component={AboutPage} />
           <Route path="/about" component={usaboutus} />
            <Route path="/contact-us" component={uscontactus} />
          <Route path="/careers" component={CareersPage} />
          <Route path="/au/contact" component={ContactPage} />
           <Route path="/au/privacy" component={PrivacyPage} />
            <Route path="/privacy" component={usprivacy} />
            <Route path="/au/security" component={ussecurity} />
            <Route path="/gdpr" component={usgdpr} />
            <Route path="/cookies" component={uscookies} />
          <Route path="/au/terms" component={TermsPage} />
          <Route path="/au/security" component={SecurityPage} />
          <Route path="/au/gdpr" component={GDPRPage} />
          <Route path="/au/cookies" component={CookiesPage} />
          <Route path="/docs" component={DocsPage} />
          <Route path="/au/docs" component={DocsPage} />
          <Route path="/au/blog" component={Blog} />
              <Route path="/blog" component={usBlog} />
          {/* <Route path="/new-landing" component={NewLanding} /> */}
          <Route path="/solutions" component={SolutionPage} />
        <Route path="/solutions/ai-phone-answering" component={USAIPhoneAnsweringPage} />
        <Route path="/solutions/ai-outbound-calling" component={UsAIOutboundPage} />
        <Route path="/solutions/ai-appointment-booking" component={UsAIAppointmentBookingPage} />
                <Route path="/solutions/ai-lead-qualification" component={uslead} />
                <Route path="/solutions/ai-customer-support" component={uscustomer} />
                <Route path="/solutions/ai-workflow-automation" component={usworkflow} />
                 <Route path="/solutions/ai-call-center" component={uscallcenter} />
                 <Route path="/solutions/ai-communication-platform" component={aicommunication} />
                  <Route path="/solutions/ai-custom-agents" component={uscallagent} />
 <Route path="/solutions/ai-crm-platform" component={uscrm} />
          <Route path="/solutions/:slug" component={ussolutions} />
<Route path="/au/solutions/:slug" component={AIPhoneAnsweringPage} />
          <Route path="/au/industries" component={IndustriesPage} />

          <Route path="/industries" component={usindustries} />
          <Route path="/au/industries/healthcare" component={HealthcareIndustryPage} />
            <Route path="/au/industries/financial-services" component={financial} />
                        <Route path="/au/industries/legal" component={Legal} />
            <Route path="/industries/healthcare" component={ushealthcare} />
             <Route path="/industries/education" component={usEducation} />
              <Route path="/industries/plumbing" component={usplumbing} />
                <Route path="/industries/real-estate" component={usrealestate} />
                 <Route path="/industries/hvac" component={usHavc } />
                      <Route path="/industries/law-firm" component={uslaw} />
                      <Route path="/industries/resturant" component={resturant} />
                      <Route path="/industries/automotive" component={usauto} />
                      <Route path="/industries/salon-and-spa" component={usspa} />
                          <Route path="/industries/electrician" component={uselectrician} />

                                            <Route path="/industries/locksmith" component={locksmith} />
          <Route path="/au/industry/:slug" component={ServicesType} />
            <Route path="/industry/:slug" component={ServicesType} />
            <Route path='/terms' component={USTermsPage} />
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
          <Route path="/blog/white-label-calling" component={WhiteLabelCalling} /> */}
          {/* <Route path="/blog/ai-call-routing" component={AICallRouting} />
          <Route path="/blog/voice-based-automation" component={VoiceBasedAutomation} />
          <Route path="/blog/appointment-scheduling-ai" component={AppointmentSchedulingAI} />
          <Route path="/blog/live-human-call-jump-in" component={LiveHumanCallJumpIn} /> */}
          {/* <Route path="/blog/smart-voicemail-fallback" component={SmartVoicemailFallback} /> */}
           <Route path="/au/blog/the-anatomy-of-an-ai-phone-agent" component={TheAnatomyOfAIPhoneAgent} />
          <Route path="/au/blog/how-ai-phone-agents-handle-multiple-calls" component={HowAIPhoneAgentsHandleMultipleCalls} />
          {/* <Route path="/blog/ai-receptionist" component={AIReceptionist} /> */}
          <Route path="/au/blog/stop-outbound-calls-spam-ai-phone-agents" component={StopOutboundCallsSpam} />
          <Route path="/au/blog/agentic-ai-handling-calls-without-human-help" component={AgenticAIHandlingCalls} />
          <Route path="/au/blog/ai-phone-agents-ultimate-guide-scaling-business-calls" component={AIPhoneAgentsUltimateGuide} />
          <Route path="/au/blog/ai-receptionists-vs-human-employees-business-growth" component={AIReceptionistsVsHumanEmployees} />
          <Route path="/au/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai" component={HealthcareLegalRealEstateAutomateAppointments} />
          <Route path="/au/blog/types-of-ai-agents-and-how-to-choose" component={TypesOfAIAgentsAndHowToChoose} />
          <Route path="/au/blog/how-voice-ai-powers-smarter-call-management-for-receptionists" component={HowVoiceAIPowersSmarterCallManagementForReceptionists} />
          <Route path="/au/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies" component={FiftyKCustomBuildOr97WhiteLabel} />
          <Route path="/au/blog/ai-agents-in-modern-customer-support" component={AIAgentsInModernCustomerSupport} />
          <Route path="/au/blog/ai-call-monitoring-quality-call-automation-platforms" component={AICallMonitoringQualityCallAutomationPlatforms} />
          <Route path="/au/blog/callacy-ai-intelligent-phone-workflows" component={CallacyAIIntelligentPhoneWorkflows} />
          <Route path="/au/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026" component={TheUltimateWhiteLabelVoiceAIChecklist} />
          <Route path="/au/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook" component={HowToSellAIVoiceAgents} />
          <Route path="/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared" component={AnsweringServiceCostVsAIPhoneAgents} />
          <Route path="/au/blog/traditional-systems-vs-callacy-ai-solutions" component={TraditionalSystemsVsCallacyAI} />
          <Route path="/au/blog/how-to-build-ai-receptionists" component={HowToBuildAIReceptionists} />
          <Route path="/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers" component={HowAIReceptionistsHelpHospitals} />
          <Route path="/au/blog/how-to-learn-ai-workflow-automation" component={HowtoLearnAIWorkflowAutomation}/>
          <Route path="/au/blog/best-ai-receptionist-for-small-business" component={BestAIReceptionistForSmallBusiness} />
          <Route path="/au/blog/best-ai-phone-answering-service" component={BestAIPhoneAnsweringService} />
          <Route path="/au/blog/what-is-an-ai-voice-agent" component={WhatIsAnAIVoiceAgent} />
          <Route path="/blog/best-ai-phone-call-agent-with-background-noise" component={BestAIPhoneCallAgentWithBackgroundNoise} />
          <Route path="/au/blog/what-is-ai-powered-scheduling-software" component={WhatIsAIPoweredSchedulingSoftware} />
          <Route path="/blog/5-disadvantages-of-ai" component={FiveDisadvantagesOfAI} />
          <Route path="/blog/top-rated-ai-outbound-calling-software-for-business" component={TopRatedAIOutboundCallingSoftware} />
          <Route path="/au/blog/ai-call-automation-in-australia" component={AICallAutomationInAustralia} />
          <Route path="/blog/top-rated-ai-outbound-calling-software-for-business" component={TopRatedAIOutboundCallingSoftware} />
          <Route path="/au/blog/best-ai-phone-agent-services-for-small-businesses" component={BestAIPhoneAgentServicesForSmallBusinesses} />
          <Route path="/au/blog/best-ai-receptionist-services-in-melbourne" component={BestAIReceptionistServicesInMelbourne} />
          <Route path="/au/blog/top-ai-receptionist-sydney" component={TopAIReceptionistSydney} />
          <Route path="/au/blog/how-ai-receptionists-work-australia" component={HowAIReceptionistsWorkAustralia} />
                    <Route path="au/blog/best-ai-for-business-integration-australia" component={aublogbestaiforbusinessintegrationaustralia} />
          <Route path="/blog/what-is-the-best-ai-answering-service" component={WhatIsTheBestAIAnsweringService} />
          <Route path="/blog/best-ai-phone-answering-service" component={USBestAIPhoneAnsweringService} />
          <Route path="/blog/best-ai-receptionist-small-business-in-2026" component={USBestAIReceptionistSmallBusiness} />
          <Route path="/blog/how-to-build-ai-voice-agent" component={USHowToBuildAIVoiceAgent} />
          <Route path="/blog/what-are-the-best-ai-voice-agents" component={USWhatAreTheBestAIVoiceAgents} />
          <Route path="/blog/best-ai-appointment-booking-healthcare" component={aubloghowaireceptionistsworkaustralia} />
          <Route path="/blog/best-ai-scheduling-assistants" component={BestAISchedulingAssistants} />
          <Route path="/blog/best-ai-agent-for-customer-service" component={BestAIAgentForCustomerService} />
          <Route path="/blog/best-ai-receptionist-for-law-firms" component={BestAIReceptionistForLawFirms} />
          <Route path="/blog/how-to-choose-the-best-ai-receptionist-for-home-services" component={HowToChooseBestAIReceptionistForHomeServices} />
          <Route path="/au/blog/top-ai-receptionist-software-for-hr-departments" component={TopAIReceptionistSoftwareForHRDepartments} />
          <Route path="/au/blog/top-ai-voice-solutions-for-customer-service-australia" component={TopAIVoiceSolutionsAustralia} />
          <Route path="/au/blog/best-ai-receptionist-for-real-estate-agents" component={BestAIReceptionistForRealEstateAgents} />
          <Route path="/au/blog/best-ai-solutions-for-hospitality" component={BestAISolutionsForHospitality} />
          <Route path="/industries/electrician" component={usElectrician} />
           {/* Industries */}
           <Route path="/au/industries/healthcare" component={HealthcareIndustryPage} />
          <Route path="/au/industries/real-estate" component={RealEsate} />
           <Route path="/au/industries/automotive" component={Automotive} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
      <Suspense fallback={null}><PromoPopupController /></Suspense>
      <Suspense fallback={null}><CookieConsentBanner /></Suspense>
      <Toaster />
    </>
  );
}
