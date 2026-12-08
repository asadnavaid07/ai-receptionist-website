import { lazy, Suspense, useEffect, useState, type CSSProperties } from "react";
import { Switch, Route, useLocation, Link } from "wouter";
import { BLOG_REGIONS, blogPath } from "@/lib/blogApi";
import { ErrorBoundary } from "@/components/error-boundary";
import { COUNTRY_CONFIGS } from "@/lib/country-pricing";

const PromoPopupController = lazy(() => import("@/components/promo-popup").then(m => ({ default: m.PromoPopupController })));
const CookieConsentBanner = lazy(() => import("@/components/cookie-consent").then(m => ({ default: m.CookieConsentBanner })));
const ChatWidget = lazy(() => import("@/components/chat/chat-widget").then(m => ({ default: m.ChatWidget })));
const Toaster = lazy(() => import("@/components/ui/toaster").then(m => ({ default: m.Toaster })));
const Landing = lazy(() => import("@/pages/landing"));
const CaLanding = lazy(() => import("@/pages/calanding"));
const UkLanding = lazy(() => import("@/pages/uklanding"));
const PricingPage               = lazy(() => import("@/pages/pricing"));
const HowItWorksPage            = lazy(() => import("@/pages/how-it-works"));
const ComparisonPage            = lazy(() => import("@/pages/comparison"));
const AboutPage                 = lazy(() => import("@/pages/about"));
const CareersPage               = lazy(() => import("@/pages/careers"));
const AffiliatesPage            = lazy(() => import("@/pages/affiliates"));
const ContactPage               = lazy(() => import("@/pages/contact"));
const CaseStudiesPage           = lazy(() => import("@/pages/case-studies"));
const TestimonialsPage          = lazy(() => import("@/pages/testimonials"));
const BrownBearCallacyCaseStudy = lazy(() => import("@/pages/case-studies/brown-bear-callacy"));
const MasterLocksmithOxnardCaseStudy   = lazy(() => import("@/pages/case-studies/master-locksmith-oxnard-callacy"));
const MoserMotorsCaseStudy             = lazy(() => import("@/pages/case-studies/moser-motors-callacy"));
const DamianEalesCaseStudy             = lazy(() => import("@/pages/case-studies/damian-eales-callacy"));
const LaurieBranchCaseStudy            = lazy(() => import("@/pages/case-studies/laurie-branch-callacy"));
const DavidLavenderCaseStudy           = lazy(() => import("@/pages/case-studies/david-lavender-callacy"));
const PrivacyPage               = lazy(() => import("@/pages/privacy"));
const TermsPage                 = lazy(() => import("@/pages/terms"));
const USTermsPage               = lazy(() => import("@/pages/usterms"));
const SecurityPage              = lazy(() => import("@/pages/security"));
const GDPRPage                  = lazy(() => import("@/pages/gdpr"));
const AccountDeletionPage       = lazy(() => import("@/pages/account-deletion"));
const ZoomIntegrationPage        = lazy(() => import("@/pages/zoom-integration"));
const CookiesPage               = lazy(() => import("@/pages/cookies"));
const DocsPage                  = lazy(() => import("@/pages/docs"));
const USDocsPage                  = lazy(() => import("@/pages/usdocs"));
const Blog                      = lazy(() => import("@/pages/blog"));
const BlogEmbedTest = lazy(() => import("@/pages/blog-embed-test"));
const UsIndustries              = lazy(() => import("@/pages/usindustries"));
const IndustriesPage            = lazy(() => import("@/pages/industries"));
const HealthcareIndustryPage      = lazy(() => import("@/pages/industries/healthcare"));
const SolutionPage                = lazy(() => import("@/pages/Solution"));
const AIPhoneAnsweringPage        = lazy(() => import("@/pages/solutions/ai-phone-answering"));
const NzLanding =lazy(()=>import("@/pages/nzlanding"));

const USWhitelabel=lazy(()=>import("@/pages/blog/white-label-calling"));
const USworkflow=lazy(()=>import("@/pages/blog/voice-based-automation"));
const USmissedCall=lazy(() => import("@/pages/missed-call-automation"));
const TheAnatomyOfAIPhoneAgent  = lazy(() => import("@/pages/blog/the-anatomy-of-an-ai-phone-agent"));
const HowAIPhoneAgentsHandleMultipleCalls = lazy(() => import("@/pages/blog/how-ai-phone-agents-handle-multiple-calls"));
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
const Financial = lazy(() => import("@/pages/industries/financial"));
const Automotive = lazy(() => import("@/pages/industries/automotive"));
const Legal = lazy(() => import("@/pages/industries/legal"));
const HowtoLearnAIWorkflowAutomation = lazy(() => import("@/pages/blog/how-to-learn-ai-workflow-automation.tsx"))
const BestAIReceptionistForSmallBusiness = lazy(() => import("@/pages/blog/best-ai-receptionist-for-small-business"))
const BestAIReceptionistLawFirms = lazy(() => import("@/pages/blog/best-ai-receptionist-law-firms"))
const BestAIAnsweringForHomeService = lazy(() => import("@/pages/blog/best-ai-answering-for-home-service"))
const LowCostVirtualReceptionist = lazy(() => import("@/pages/blog/low-cost-virtual-receptionist"))
const AIAnsweringServiceCostPerMonth = lazy(() => import("@/pages/blog/ai-answering-service-cost-per-month"))
const TopAIReceptionistSoftwareForHRDepartments = lazy(() => import("@/pages/blog/top-ai-receptionist-software-for-hr-departments"))
const BestAIPhoneAnsweringService = lazy(() => import("@/pages/blog/best-ai-phone-answering-service"))
const WhatIsAnAIVoiceAgent = lazy(() => import("@/pages/blog/what-is-an-ai-voice-agent"))
const BestAIPhoneCallAgentWithBackgroundNoise = lazy(() => import("@/pages/blog/best-ai-phone-call-agent-with-background-noise"))
const WhatIsAIPoweredSchedulingSoftware = lazy(() => import("@/pages/blog/what-is-ai-powered-scheduling-software"))
const FiveDisadvantagesOfAI = lazy(() => import("@/pages/blog/5-disadvantages-of-ai"))
const AIOutboundCallingSoftwareAgent = lazy(() => import("@/pages/blog/ai-outbound-calling-software-agent-software"))
const AICallAutomationInAustralia = lazy(() => import("@/pages/blog/ai-call-automation-in-australia"))
const BestAIPhoneAgentServicesForSmallBusinesses = lazy(() => import("@/pages/blog/best-ai-phone-agent-services-for-small-businesses"))
const BestAIReceptionistServicesInMelbourne = lazy(() => import("@/pages/blog/best-ai-receptionist-services-in-melbourne"))
const TopAIReceptionistSydney = lazy(() => import("@/pages/blog/top-ai-receptionist-sydney"))
const HowAIReceptionistsWorkAustralia = lazy(() => import("@/pages/blog/how-ai-receptionists-work-australia"))
const WhatIsTheBestAIAnsweringService = lazy(() => import("@/pages/blog/what-is-the-best-ai-answering-service"))
const USBestAIPhoneAnsweringService = lazy(() => import("@/pages/blog/us-best-ai-phone-answering-service"))
const USBestAIReceptionistSmallBusiness = lazy(() => import("@/pages/blog/us-best-ai-receptionist-small-business"))
const ConversionRateOptimization = lazy(() => import("@/pages/blog/conversion-rate-optimization"))
const USHowToBuildAIVoiceAgent = lazy(() => import("@/pages/blog/us-how-to-build-ai-voice-agent"))
const USAIVoiceAgentWhatItIs = lazy(() => import("@/pages/blog/us-ai-voice-agent-what-it-is-how-it-works"))
const BestHVACAIVirtualReceptionists = lazy(() => import("@/pages/blog/best-hvac-ai-virtual-receptionists"))
const AIReceptionistCostMedicalPractice = lazy(() => import("@/pages/blog/ai-receptionist-cost-medical-practice"))
const CompleteGuideAIInboundOutboundCallingSystem = lazy(() => import("@/pages/blog/complete-guide-ai-inbound-outbound-calling-system"))
const WhyOutboundCallingFails = lazy(() => import("@/pages/blog/why-outbound-calling-fails"))
const InboundCallHandlingStrategiesBetterCustomerService = lazy(() => import("@/pages/blog/inbound-call-handling-strategies-better-customer-service"))
const InboundCallsExplained = lazy(() => import("@/pages/blog/inbound-calls-explained"))
const AutomatePlumbingAnsweringServiceEmergencyCalls = lazy(() => import("@/pages/blog/automate-plumbing-answering-service-emergency-calls"))
const AfterHoursLeadCaptureSystemPlumbers = lazy(() => import("@/pages/blog/after-hours-lead-capture-system-plumbers"))
const CaptureEmergencyPlumbingLeads = lazy(() => import("@/pages/blog/capture-emergency-plumbing-leads"))
const BestAIReceptionistAutoLocksmithsVehicleLockouts = lazy(() => import("@/pages/blog/best-ai-receptionist-auto-locksmiths-vehicle-lockouts"))
const AutomatedVehicleLockoutDispatchAI = lazy(() => import("@/pages/blog/automated-vehicle-lockout-dispatch-ai"))
const AutoLocksmithsHandleCallsMidJobAI = lazy(() => import("@/pages/blog/auto-locksmiths-handle-calls-mid-job-ai"))
const SetupAfterHoursCallDispatchingLocksmith = lazy(() => import("@/pages/blog/setup-24-7-after-hours-call-dispatching-locksmith"))
const USWhatAreTheBestAIVoiceAgents = lazy(() => import("@/pages/blog/us-what-are-the-best-ai-voice-agents"))
const AUaireceptionistmedicalclinicsaustralia = lazy(() => import("@/pages/blog/ai-receptionist-medical-clinics-australia"))
const UsElectrician = lazy(() => import("@/pages/usindustries/electrician"))
const UsRealestate = lazy(() => import("@/pages/usindustries/realestate"));
const UsHealthcare = lazy(() => import("@/pages/usindustries/healthcare"));
const UsPlumbing = lazy(() => import("@/pages/usindustries/plumbing"));
const UsLaw = lazy(() => import("@/pages/usindustries/LawFirms"));
const UsHavc = lazy(() => import("@/pages/usindustries/Hvac"));
const UsEducation = lazy(() => import("@/pages/usindustries/education"));
const UsBlog = lazy(() => import("@/pages/usblog"));
const Guide = lazy(() => import("@/pages/guide"));
const BlogIndex = lazy(() => import("@/pages/blog-index"));
const ApiBlogPost = lazy(() => import("@/pages/blog/api-blog-post"));
const TrendingPage = lazy(() => import("@/pages/trending"));
const USIranWarSupplyChain = lazy(() => import("@/pages/trending-articles/us-iran-war-supply-chain-disruption-outbound-ai"));
const RisingFuelPricesIranWar = lazy(() => import("@/pages/trending-articles/rising-fuel-prices-iran-war-ai-receptionists"));
const IndustryGuidePage = lazy(() => import("@/pages/industry-guide"));
const ForAiAgents = lazy(() => import("@/pages/for-ai-agents"));
const IndustryGuideArticle = lazy(() => import("@/pages/industry-guide-article"));
const CallacyVsSmithAiComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-smith-ai"));
const CallacyVsDialzaraComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-dialzara"));
const CallacyVsNexaComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-nexa"));
const CallacyVsRosieAiComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-rosie-ai"));
const CallacyVsMyAiFrontDeskComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-my-ai-front-desk"));
const CallacyVsSynthflowAiComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-synthflow-ai"));
const CallacyVsAvocaComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-avoca"));
const CallacyVsCallBirdAiComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-callbird-ai"));
const CallacyVsGoodcallComparison2 = lazy(() => import("@/pages/comparisonblogs/callacy-vs-goodcall"));
const CallacyVsRingCentralAiReceptionistComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-ringcentral-ai-receptionist"));
const CallacyVsQuoComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-quo"));
const CallacyVsPoshComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-posh"));
const CallacyVsClaraAiComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-clara-ai-receptionist"));
const CallacyVsUpfirstComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-upfirst"));
const CallacyVsRubyComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-ruby-receptionists"));
const CallacyVsPhonelyComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-phonely"));
const CallacyVsNumaComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-numa"));
const CallacyVsWelcoComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-welco"));
const CallacyVsGrasshopperComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-grasshopper"));
const CallacyVsAnswerForceComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-answerforce"));
const CallacyVsJustCallComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-justcall"));
const CallacyVsAlloComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-allo"));
const CallacyVsAbbyConnectComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-abby-connect"));
const CallacyVsAnsweringLegalComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-answering-legal"));
const CallacyVsLexReceptionComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-lex-reception"));
const AlternativePage = lazy(() => import("@/pages/alternatives/alternative-page"));
// const CallacyVsDialzaraComparison = lazy(() => import("@/pages/comparisonblogs/callacy-vs-dialzara"));
const AreaCodePage = lazy(() => import("@/pages/area-code"));
const AreaCodeDetail = lazy(() => import("@/pages/area-code-detail"));
const Resturant = lazy(() => import("@/pages/usindustries/Restaurants"));
const Locksmith = lazy(() => import("@/pages/usindustries/Locksmith"));
const UsContactus = lazy(() => import("@/pages/uscontact"));
const UkContactus = lazy(() => import("@/pages/ukcontact"));
const UsAboutus = lazy(() => import("@/pages/usabout"));
const UkAboutus = lazy(() => import("@/pages/ukabout"));
const UsGdpr = lazy(() => import("@/pages/usgdpr"));
const UsSecurity = lazy(() => import("@/pages/ussecurity"));
const UsCookies = lazy(() => import("@/pages/uscookies"));
const UsPrivacy = lazy(() => import("@/pages/privacyus"));
const UsSolutions = lazy(() => import("@/pages/ussolutions"));
const UsAuto = lazy(() => import("@/pages/usindustries/Automotive"));
const UsSpa = lazy(() => import("@/pages/usindustries/salon"));
const UsaIPhoneAnsweringPage = lazy(() => import("@/pages/ussolutions/ai-phone-answering"));
const UsAIOutboundPage = lazy(() => import("@/pages/ussolutions/ai-outbound-calling"));
const UsAIAppointmentBookingPage = lazy(() => import("@/pages/ussolutions/ai-appointment-booking"));
const UsLead = lazy(() => import("@/pages/ussolutions/ai-lead-qualification"));
const UsCustomer = lazy(() => import("@/pages/ussolutions/ai-customer-support"));
const UsWorkflow = lazy(() => import("@/pages/ussolutions/ai-workflow-automation"));
const UsCrm = lazy(() => import("@/pages/ussolutions/ai-crm-platform"));
const UsCallcenter = lazy(() => import("@/pages/ussolutions/ai-call-center"));
const UsCallagent = lazy(() => import("@/pages/ussolutions/ai-custom-agents"));
// const AITextMessaging = lazy(() => import("@/pages/NewSolutions/template"));
const Aublogbestaiforbusinessintegrationaustralia = lazy(() => import("@/pages/blog/best-ai-for-business-integration-australia"));
const AiCommunication = lazy(() => import("@/pages/ussolutions/ai-communication-platform"));
const Aubloghowaireceptionistsworkaustralia = lazy(() => import("@/pages/blog/best-ai-appointment-booking-healthcare"));
const BestAISchedulingAssistantSoftware = lazy(() => import("@/pages/blog/best-ai-scheduling-assistant-software"));
const AIAnsweringFeaturesForInsuranceAgencies = lazy(() => import("@/pages/blog/ai-answering-features-for-insurance-agencies"));
const BestAIAgentForCustomerService = lazy(() => import("@/pages/blog/best-ai-agent-for-customer-service"));
const TopAIVoiceSolutionsAustralia = lazy(() => import("@/pages/blog/top-ai-voice-solutions-for-customer-service-australia"));
const BestAIReceptionistForRealEstateAgents = lazy(() => import("@/pages/blog/best-ai-receptionist-for-real-estate-agents"));
const BestAISolutionsForHospitality = lazy(() => import("@/pages/blog/best-ai-solutions-for-hospitality"));
const AIReceptionistForRestaurantsAustralia = lazy(() => import("@/pages/blog/ai-receptionist-for-restaurants-australia"));
const StartupsAIReceptionistPhoneSupport = lazy(() => import("@/pages/blog/startups-ai-receptionist-phone-support"));
const AIAnsweringServiceAutoRepair = lazy(() => import("@/pages/blog/ai-answering-service-auto-repair"));
const AIVoiceAgentForPropertyManagement = lazy(() => import("@/pages/blog/ai-voice-agent-for-property-management"));
const AIMedicalReceptionist2026 = lazy(() => import("@/pages/blog/ai-medical-receptionist-2026"));
const AIReceptionistForMedSpas = lazy(() => import("@/pages/blog/ai-receptionist-for-med-spas"));
const VirtualAssistantForInsuranceAgencies = lazy(() => import("@/pages/blog/virtual-assistant-for-insurance-agencies"));
const AIInCustomerService = lazy(() => import("@/pages/blog/ai-in-customer-service"));
const BestAIChatbotsForBusiness2026 = lazy(() => import("@/pages/blog/best-ai-chatbots-for-business-2026"));
const HowDoesAnAIReceptionistWork = lazy(() => import("@/pages/blog/how-does-an-ai-receptionist-work"));
const BestAIReceptionistInAustralia = lazy(() => import("@/pages/blog/best-ai-receptionist-in-australia"));
const BestAIAnsweringServiceLawFirmsAustralia = lazy(() => import("@/pages/blog/best-ai-answering-service-law-firms-australia"))
const BestVirtualAnsweringServicesSmallBusinesses = lazy(() => import("@/pages/blog/best-virtual-answering-services-small-businesses"));
const TwoAMMissedCallsNoAnswer = lazy(() => import("@/pages/blog/2am-missed-calls-no-answer"));
const AIReceptionistRealEstateBusiness = lazy(() => import("@/pages/blog/ai-receptionist-real-estate-business"));
const HowToSetUpAICallCenter = lazy(() => import("@/pages/blog/how-to-set-up-ai-call-center"));
const AIAgentLeadQualification = lazy(() => import("@/pages/blog/ai-agent-lead-qualification"));
const HowMuchOutsourceCustomerService = lazy(() => import("@/pages/blog/how-much-does-it-cost-to-outsource-customer-service"));
const WhatToAvoidCustomerServiceOutsourcing = lazy(() => import("@/pages/blog/what-to-avoid-customer-service-outsourcing-company"));
const LegalAnsweringServiceCost = lazy(() => import("@/pages/blog/legal-answering-service-cost"));
const HowToChooseBestAIReceptionistForHR = lazy(() => import("@/pages/blog/how-to-choose-best-ai-receptionist-for-hr"));
const BestAIChatbotShopifyCustomerSupport = lazy(() => import("@/pages/blog/best-ai-chatbot-shopify-customer-support"));
const AIPoweredChatbotsHelpBusinesses = lazy(() => import("@/pages/blog/ai-powered-chatbots-help-businesses"));
const SevenCommonCROMistakes = lazy(() => import("@/pages/blog/7-common-cro-mistakes-silently-killing-your-sales"));
const HandleMissedCallsWithPatients = lazy(() => import("@/pages/blog/handle-missed-calls-with-patients"));
const HealthcareAutomationImproveSystems = lazy(() => import("@/pages/blog/healthcare-automation-improve-systems"));
const AIAutoShopReceptionist = lazy(() => import("@/pages/blog/ai-auto-shop-receptionist"));
const AIAutomatedBusinessQuotes = lazy(() => import("@/pages/blog/ai-automated-business-quotes"));
const BestAutomatedQuotingSoftwareSmallBusiness = lazy(() => import("@/pages/blog/best-automated-quoting-software-small-business"));
const FutureOfAIAutomotiveRepairShop = lazy(() => import("@/pages/blog/future-of-ai-automotive-repair-shop"));
const AIReceptionistCostAutomotiveRepairShop = lazy(() => import("@/pages/blog/ai-receptionist-cost-automotive-repair-shop"));
const AIVoiceReceptionistVeterinaryClinics = lazy(() => import("@/pages/blog/ai-voice-receptionist-veterinary-clinics"));
const AIVoiceReceptionistVeterinaryClientService = lazy(() => import("@/pages/blog/ai-voice-receptionist-veterinary-client-service"));
const AIVoiceAgentVetAfterHoursEmergencyTriage = lazy(() => import("@/pages/blog/ai-voice-agent-vet-after-hours-emergency-triage"));
const AIReceptionistMistakesConfuseCallers = lazy(() => import("@/pages/blog/ai-receptionist-mistakes-confuse-callers"));
const FutureOfInsuranceSalesVoiceAILeadCapture = lazy(() => import("@/pages/blog/future-of-insurance-sales-voice-ai-lead-capture"));
const AIPhoneAnsweringCarWashDetailingGuide = lazy(() => import("@/pages/blog/ai-phone-answering-car-wash-detailing-guide"));
const VoiceAIInsuranceSpeedToLead = lazy(() => import("@/pages/blog/voice-ai-insurance-speed-to-lead-response-time"));
const CarWashMissedCallsAIAnswering = lazy(() => import("@/pages/blog/car-wash-missed-calls-ai-answering"));
const CallTranscriptionCRMIntegrationGuide = lazy(() => import("@/pages/blog/call-transcription-crm-integration-guide"));
const VoiceAICarWashPOSIntegrationGuide = lazy(() => import("@/pages/blog/voice-ai-car-wash-pos-integration-guide"));
const BestAIAnsweringServiceForContractors = lazy(() => import("@/pages/blog/best-ai-answering-service-for-contractors"));
const BestAIPracticeManagementSoloLawFirm = lazy(() => import("@/pages/blog/best-ai-practice-management-setup-solo-law-firm"));
const AIQuotesInvoicesAutomaticallySmallBusiness = lazy(() => import("@/pages/blog/ai-quotes-invoices-automatically-small-business"));
const CallacyVsTraditionalReceptionist = lazy(() => import("@/pages/blog/callacy-vs-traditional-receptionist-front-office-comparison"));
const CanAISendQuotesInvoicesAutomatically = lazy(() => import("@/pages/blog/can-ai-send-quotes-invoices-automatically-small-business"));
const WhyBusinessesSwitchingAIReceptionists2026 = lazy(() => import("@/pages/blog/why-businesses-switching-ai-receptionists-2026"));
const AIReceptionistVsChatbotDifferences = lazy(() => import("@/pages/blog/ai-receptionist-vs-chatbot-differences"));
const AutomatedAnsweringServiceForSmallBusiness = lazy(() => import("@/pages/blog/automated-answering-service-for-small-business"));
const LawyerVirtualReceptionistTroTriageConflictChecks = lazy(() => import("@/pages/blog/lawyer-virtual-receptionist-tro-triage-conflict-checks"));
const SignsYourBusinessNeedsAIReceptionist = lazy(() => import("@/pages/blog/signs-your-business-needs-ai-receptionist"));
const BestVirtualReceptionistsDentalOffices = lazy(() => import("@/pages/blog/best-virtual-receptionists-dental-offices"));
const BestAIReceptionistDentalClinics = lazy(() => import("@/pages/blog/best-ai-receptionist-dental-clinics"));
const USAIReceptionistPlumbingBusinessesSanFrancisco = lazy(() => import("@/pages/blog/us-ai-receptionist-plumbing-businesses-san-francisco"))
const USHowToChooseBestAIVoiceAgentBusiness = lazy(() => import("@/pages/blog/us-how-to-choose-best-ai-voice-agent-business"));
const PhoneAnsweringMistakes = lazy(() => import("@/pages/blog/phone-answering-mistakes-small-businesses"));
const HowToCustomizeAIReceptionist = lazy(() => import("@/pages/blog/how-to-customize-ai-receptionist-for-your-business"));
const AIReceptionistMedicalPracticeSydney = lazy(() => import("@/pages/blog/ai-receptionist-medical-practice-sydney"));
const CallacyvsSmithai = lazy(() => import("@/pages/blog/callacy-vs-smith-ai"));
const HowCallacyHandlesHundredsInboundCalls = lazy(() => import("@/pages/blog/how-callacy-handles-hundreds-inbound-calls"));
const TopAIPoweredCRMSmallBusinesses2026 = lazy(() => import("@/pages/blog/top-ai-powered-crm-small-businesses-2026"));
const CallacyvsAvoca = lazy(() => import("@/pages/blog/callacy-vs-avoca"));
const CallacyVsGoodcall = lazy(() => import("@/pages/blog/callacy-vs-goodcall-ai-receptionist"));
const CallacyVsGoodcallComparison = lazy(() => import("@/pages/blog/callacy-vs-goodcall"));
const AIReceptionistMedicalClinicsAU = lazy(() => import("@/pages/blog/ai-receptionist-medical-clinics-australia"));
const AIReceptionistVsVirtualAssistantAU = lazy(() => import("@/pages/blog/ai-receptionist-vs-virtual-assistant-australia"));
const AIReceptionistAustraliaAnswersEveryCall = lazy(() => import("@/pages/blog/ai-receptionist-australia-answers-every-call"));
const AIVoiceAgentVsIVR = lazy(() => import("@/pages/blog/ai-voice-agent-vs-traditional-ivr-small-business"));
const Auecommerce= lazy(() => import("@/pages/industries/ecommerce"));
const Auhospital= lazy(() => import("@/pages/industries/hospital"));
const Tradies =lazy(() => import("@/pages/industries/Tradies"));
const AuAutomative=lazy(() => import("@/pages/industries/automotive"));
const Auhr=lazy(() => import("@/pages/industries/recruitment-hr"));
const AuGovernment=lazy(() => import("@/pages/industries/Government"));
const Ausecurity=lazy(() => import("@/pages/industries/security"));
const AUSolutions=lazy(() => import("@/pages/solutions/ai-phone-answering"));
const AuOutbound=lazy(()=>import("@/pages/solutions/ai-outbound-calling"));
const AuAppointment=lazy(()=>import("@/pages/solutions/ai-appointment-booking"));
const AUlead=lazy(()=>import("@/pages/solutions/ai-lead-qualification"));
const AUcustomer=lazy(()=>import("@/pages/solutions/ai-customer-support"));
const AUaiWorkflow=lazy(()=>import("@/pages/solutions/ai-workflow-automation"));
const AUcrm=lazy(()=>import("@/pages/solutions/ai-crm-platform"));
const AIcallcenter=lazy(()=>import("@/pages/solutions/ai-call-center"));
const AUCustom=lazy(()=>import("@/pages/solutions/ai-custom-agents"));
const AUcommunication=lazy(()=>import("@/pages/solutions/ai-communication-platform"));
const NewSolution=lazy(()=>import("@/pages/NewSolutions/template"));
const Callacyvsvozi=lazy(()=>import("@/pages/blog/callacy-vs-vozi"));
const CostlyMistakesAICallHandlingAU=lazy(()=>import("@/pages/blog/costly-mistakes-ai-call-handling-small-business-australia"));
const BestAIVirtualReceptionistHvacAU=lazy(()=>import("@/pages/blog/best-ai-virtual-receptionist-hvac-australia"));
const CallacyVsNexwin=lazy(()=>import("@/pages/blog/callacy-vs-nexwin-ai-receptionist-australia"));
const VirtualReceptionistCost=lazy(()=>import("@/pages/blog/virtual-receptionist-cost"));
const AIReceptionistFinancialServices=lazy(()=>import("@/pages/blog/ai-receptionist-financial-services"));
const JohnniAIAlternativesCallAnsweringService=lazy(()=>import("@/pages/blog/johnni-ai-alternatives-call-answering-service"));
const CheapestCallAnsweringServiceSmallBusiness=lazy(()=>import("@/pages/blog/cheapest-call-answering-service-small-business"));
const AnsweringServiceAlternativeUnder30PerMonth=lazy(()=>import("@/pages/blog/answering-service-alternative-under-30-per-month"));
const QuoteFollowupsAIAustralianTradies=lazy(()=>import("@/pages/blog/quote-followups-ai-australian-tradies"));
const AIReceptionistSmallBusiness=lazy(()=>import("@/pages/blog/ai-receptionist-small-business"));
const BestAIReceptionistTradies=lazy(()=>import("@/pages/blog/best-ai-receptionist-tradies"));
const AIJobManagementForAussieTradies=lazy(()=>import("@/pages/blog/ai-job-management-for-aussie-tradies"));
const AIVoiceAgentRoofingInboundOutboundCalls=lazy(()=>import("@/pages/blog/ai-voice-agent-roofing-inbound-outbound-calls"));
const WhyEcommerceCustomersLoveAIReceptionists=lazy(()=>import("@/pages/blog/why-ecommerce-customers-love-ai-receptionists"));
const AutomateHVACBookingEmergencyCalls=lazy(()=>import("@/pages/blog/automate-hvac-booking-emergency-calls"));
const AIVoiceAgentsGovernmentCitizenSupport=lazy(()=>import("@/pages/blog/ai-voice-agents-government-citizen-support"));
const HowAIVoiceAssistantsWorkGovernmentSector = lazy(() => import("@/pages/blog/how-ai-voice-assistants-work-government-sector"));
const HvacTechniciansSchedulingAIBooking=lazy(()=>import("@/pages/blog/hvac-technicians-scheduling-ai-booking"));
const InboundVsOutboundAICallingSmallBusinessGuide=lazy(()=>import("@/pages/blog/inbound-vs-outbound-ai-calling-small-business-guide"));
const AutomatingOutboundAICallWorkflowsLeadFollowUp=lazy(()=>import("@/pages/blog/automating-outbound-ai-call-workflows-lead-follow-up"));
const WhyOutboundCallsFailInboundAIFixesIt = lazy(() => import("@/pages/blog/why-outbound-calls-fail-inbound-ai-fixes-it"));
const AIAutomationStopsBadOutboundLeads = lazy(() => import("@/pages/blog/ai-automation-stops-bad-outbound-leads"));
const AutoFilterUnqualifiedOutboundLeadsAI = lazy(() => import("@/pages/blog/auto-filter-unqualified-outbound-leads-ai"));
const GasFittersVoiceAIAfterHoursCalls = lazy(() => import("@/pages/blog/gas-fitters-voice-ai-after-hours-calls"));
const AICommunicationPlatformScalesInboundOutbound = lazy(() => import("@/pages/blog/ai-communication-platform-scales-inbound-outbound"));
const VoiceAITradiesEmergencyCallouts = lazy(() => import("@/pages/blog/voice-ai-tradies-emergency-callouts"));
const QualifyEmergencyLeadsWithoutAnswering = lazy(() => import("@/pages/blog/qualify-emergency-leads-without-answering"));
const AIOutboundCallingHomeServiceAU=lazy(()=>import("@/pages/blog/ai-outbound-calling-home-service-businesses-australia"));
const AIVoiceAgentsSmallBusinessExamplesAU=lazy(()=>import("@/pages/blog/ai-voice-agents-small-business-never-miss-call-examples"));
const BestAIReceptionistsAustralia=lazy(()=>import("@/pages/blog/best-ai-receptionists-australia"));
const HowCallacyAutomatesFrontDeskTradiesAU=lazy(()=>import("@/pages/blog/how-callacy-automates-front-desk-tradies-australia"));
const BestAIAirConditioningAU=lazy(()=>import("@/pages/blog/best-ai-answer-calls-book-jobs-air-conditioning-australia"));
const AIreceptionistUs=lazy(()=>import("@/pages/ussolutions/ai-receptionist"));
const HVACAISchedulingSystems = lazy(() => import("@/pages/blog/hvac-ai-scheduling-systems-2026"));
const AIVoiceReceptionistForHvacIn2026 = lazy(() => import("@/pages/blog/ai-voice-receptionist-for-hvac-in-2026"));
const AIVoiceReceptionistHvacShops = lazy(() => import("@/pages/blog/ai-voice-receptionist-hvac-shops"));
const USroofing=lazy(()=>import("@/pages/usindustries/roofing"));
const USinsurance=lazy(()=>import("@/pages/usindustries/Insurance"));
const USDental=lazy(()=>import("@/pages/usindustries/dental"));
const UStext=lazy(()=>import("@/pages/ussolutions/ai-text-messaging"));
const AUChiropractor=lazy(()=>import("@/pages/industries/Chiropractor.tsx"));
const AUPodiatrist=lazy(()=>import("@/pages/industries/Podiatrist.tsx"))
const AUPhysiotherapist=lazy(()=>import("@/pages/industries/Physiotherapist.tsx"));
const AUgasfitters=lazy(()=>import("@/pages/industries/Gas-fitters"));
const AUactechnician=lazy(()=>import("@/pages/industries/Ac-technician.tsx"));
const AUtireshop=lazy(()=>import("@/pages/industries/Tireshop.tsx"));
const AUCarshop=lazy(()=>import("@/pages/industries/CarWash.tsx"));
const AUMechanic=lazy(()=>import("@/pages/industries/MechanicShop.tsx"));
const AUcardealer=lazy(()=>import("@/pages/industries/CarDealer.tsx"));
const AUplumbing=lazy(()=>import("@/pages/industries/Plumbing.tsx"));
const AUElectrician=lazy(()=>import("@/pages/industries/Electrician"));
const AURoofing=lazy(()=>import("@/pages/industries/Roofing"));
const AUEducation=lazy(()=>import("@/pages/industries/Education"));
const AUvet=lazy(()=>import("@/pages/industries/Vet"));
const AUhvac=lazy(()=>import("@/pages/industries/Hvac"));
const AUMedicalClinic=lazy(()=>import("@/pages/industries/MedicalClinic"));
const AUdental=lazy(()=>import("@/pages/industries/Dental"));
const AUlocksmith=lazy(()=>import("@/pages/industries/Locksmith"));
const AUlive=lazy(()=>import("@/pages/solutions/live-call-transfer.tsx"));
const AUCall=lazy(()=>import("@/pages/solutions/call-transcript.tsx"));
const AUsmart=lazy(()=>import("@/pages/solutions/smart-sheduling.tsx"));
const AUjob=lazy(()=>import("@/pages/solutions/job-manager.tsx"));
const AUinvoice=lazy(()=>import("@/pages/solutions/invoicing.tsx"));
const AUQuoting=lazy(()=>import("@/pages/solutions/Quoting.tsx"));
const AUMultingual=lazy(()=>import("@/pages/solutions/Multilingual.tsx"));
const AUIntegrations=lazy(()=>import("@/pages/solutions/Integrations.tsx"));
const AUAnalytics=lazy(()=>import("@/pages/solutions/Analytics.tsx"));
const AUTrainAgent=lazy(()=>import("@/pages/solutions/TrainAgent.tsx"));
const AUCrm=lazy(()=>import("@/pages/solutions/CRM.tsx"));
const AUAutoEmail=lazy(()=>import("@/pages/solutions/AutoEmail.tsx"));
const AUreceptionist=lazy(()=>import("@/pages/solutions/receptionist.tsx"));
const UStradies=lazy(()=>import("@/pages/usindustries/Tradies.tsx"));
const USmedical=lazy(()=>import("@/pages/usindustries/Medical.tsx"));
const USChiropractor=lazy(()=>import("@/pages/usindustries/Chiropractor.tsx"));
const USPodiatrist=lazy(()=>import("@/pages/usindustries/Podiatrist.tsx"));
const USVet=lazy(()=>import("@/pages/usindustries/Vet.tsx"));
const USphysiotherapist=lazy(()=>import("@/pages/usindustries/Physiotherapist.tsx"));
const USlivecall=lazy(()=>import("@/pages/ussolutions/live-transfer.tsx"));
const UScallTranscript=lazy(()=>import("@/pages/ussolutions/call-transcript.tsx"));
const USsmart=lazy(()=>import("@/pages/ussolutions/smart-sheduling.tsx"));
const USjob=lazy(()=>import("@/pages/ussolutions/jobs-manager.tsx"));
const USinvoice=lazy(()=>import("@/pages/ussolutions/invoicing.tsx"));
const USquoting=lazy(()=>import("@/pages/ussolutions/quoting.tsx"));
const USmultilngual=lazy(()=>import("@/pages/ussolutions/Multilingual.tsx"));
const USemail=lazy(()=>import("@/pages/ussolutions/Email.tsx"));
const UScrm=lazy(()=>import("@/pages/ussolutions/crm.tsx"));
const UsTrainAgent=lazy(()=>import("@/pages/ussolutions/TrainAgent.tsx"));
const UsAnalytics=lazy(()=>import("@/pages/ussolutions/Analytics.tsx"));
const UsIntegrations=lazy(()=>import("@/pages/ussolutions/Integrations.tsx"));
const USCar=lazy(()=>import("@/pages/usindustries/car-dealership.tsx"));
const Ustireshop=lazy(()=>import("@/pages/usindustries/Tireshop.tsx"));
const UsCarshop=lazy(()=>import("@/pages/usindustries/CarWash.tsx"));
const UsMechanic=lazy(()=>import("@/pages/usindustries/MechanicShop.tsx"));

const UkHvac=lazy(()=>import("@/pages/ukindustries/Hvac.tsx"));
const UkPlumbing=lazy(()=>import("@/pages/ukindustries/plumbing.tsx"));
const UkElectrician=lazy(()=>import("@/pages/ukindustries/electrician.tsx"));
const Ukroofing=lazy(()=>import("@/pages/ukindustries/roofing.tsx"));
const Uktyre =lazy(()=>import("@/pages/ukindustries/Tireshop.tsx"));
const Ukdental =lazy(()=>import("@/pages/ukindustries/dental.tsx"));
const Ukcarwash=lazy(()=>import("@/pages/ukindustries/CarWash.tsx"));
const UkPodiatrist=lazy(()=>import("@/pages/ukindustries/Podiatrist.tsx"));
const Ukchiropactor=lazy(()=>import("@/pages/ukindustries/Chiropractor.tsx"));
const UkPhysiotherapist=lazy(()=>import("@/pages/ukindustries/Physiotherapist.tsx"));
const UkVet=lazy(()=>import("@/pages/ukindustries/Vet.tsx"));
const UkMedical=lazy(()=>import("@/pages/ukindustries/Medical.tsx"));
// unchanged
const UkHealthcare=lazy(()=>import("@/pages/ukindustries/healthcare.tsx"));
const UkLaw=lazy(()=>import("@/pages/ukindustries/LawFirms.tsx"));
const UkRealEstate=lazy(()=>import("@/pages/ukindustries/realestate.tsx"));
const UkEducation=lazy(()=>import("@/pages/ukindustries/education.tsx"));
const UkAutomotive=lazy(()=>import("@/pages/ukindustries/Automotive.tsx"));
const UkTradies=lazy(()=>import("@/pages/ukindustries/Tradies.tsx"));
const UkMechanic=lazy(()=>import("@/pages/ukindustries/MechanicShop.tsx"));
const UkCarDealership=lazy(()=>import("@/pages/ukindustries/car-dealership.tsx"));
const UkLocksmith=lazy(()=>import("@/pages/ukindustries/Locksmith.tsx"));
const UkInsurance=lazy(()=>import("@/pages/ukindustries/Insurance.tsx"));
const UkRestaurants=lazy(()=>import("@/pages/ukindustries/Restaurants.tsx"));
const UkSalon=lazy(()=>import("@/pages/ukindustries/salon.tsx"));
// UK Solutions
const UkSolReceptionist=lazy(()=>import("@/pages/uksolutions/ai-receptionist.tsx"));
const UkSolPhoneAnswering=lazy(()=>import("@/pages/uksolutions/ai-phone-answering.tsx"));
const UkSolOutbound=lazy(()=>import("@/pages/uksolutions/ai-outbound-calling.tsx"));
const UkSolAppointment=lazy(()=>import("@/pages/uksolutions/ai-appointment-booking.tsx"));
const UkSolLead=lazy(()=>import("@/pages/uksolutions/ai-lead-qualification.tsx"));
const UkSolCustomerSupport=lazy(()=>import("@/pages/uksolutions/ai-customer-support.tsx"));
const UkSolWorkflow=lazy(()=>import("@/pages/uksolutions/ai-workflow-automation.tsx"));
const UkSolCrmPlatform=lazy(()=>import("@/pages/uksolutions/ai-crm-platform.tsx"));
const UkSolCallCenter=lazy(()=>import("@/pages/uksolutions/ai-call-center.tsx"));
const UkSolCustomAgents=lazy(()=>import("@/pages/uksolutions/ai-custom-agents.tsx"));
const UkSolCommunication=lazy(()=>import("@/pages/uksolutions/ai-communication-platform.tsx"));
const UkSolTextMessaging=lazy(()=>import("@/pages/uksolutions/ai-text-messaging.tsx"));
const UkSolEmail=lazy(()=>import("@/pages/uksolutions/Email.tsx"));
const UkSolSmartScheduling=lazy(()=>import("@/pages/uksolutions/smart-sheduling.tsx"));
const UkSolCustomerCrm=lazy(()=>import("@/pages/uksolutions/crm.tsx"));
const UkSolTrainAgent=lazy(()=>import("@/pages/uksolutions/TrainAgent.tsx"));
const UkSolLiveTransfer=lazy(()=>import("@/pages/uksolutions/live-transfer.tsx"));
const UkSolJobsManager=lazy(()=>import("@/pages/uksolutions/jobs-manager.tsx"));
const UkSolInvoicing=lazy(()=>import("@/pages/uksolutions/invoicing.tsx"));
const UkSolQuoting=lazy(()=>import("@/pages/uksolutions/quoting.tsx"));
const UkSolAnalytics=lazy(()=>import("@/pages/uksolutions/Analytics.tsx"));
const UkSolIntegrations=lazy(()=>import("@/pages/uksolutions/Integrations.tsx"));
const UkSolMultilingual=lazy(()=>import("@/pages/uksolutions/Multilingual.tsx"));
const UkSolCallTranscript=lazy(()=>import("@/pages/uksolutions/call-transcript.tsx"));
const UkFinancial=lazy(()=>import("@/pages/ukindustries/financial.tsx"));
const UkHr=lazy(()=>import("@/pages/ukindustries/Hr.tsx"));
const UKGovernment=lazy(()=>import("@/pages/ukindustries/Government.tsx"));
const UKtravel=lazy(()=>import("@/pages/ukindustries/travel.tsx"));

function NotFound() {
  const [location] = useLocation();
  const isAU = location === "/au" || location.startsWith("/au/");
  const home = isAU ? "/au" : "/";
  const solutions = isAU ? "/au/solutions" : "/solutions";
  const industries = isAU ? "/au/industries" : "/industries";
  const pricing = isAU ? "/au/pricing" : "/pricing";
  const blog = isAU ? "/au/blog" : "/blog";
  const contact = isAU ? "/au/contact" : "/contact-us";

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-12 bg-white dark:bg-black text-black dark:text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_0%,rgba(229,9,20,0.18),transparent_70%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-red-600/20 blur-[120px]" />

      <div className="relative z-10 w-full max-w-6xl grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Left: girl */}
        <div className="flex justify-center lg:justify-end">
          <img
            src="/404.webp"
            alt="404 — page not found"
            className="w-full max-w-md lg:max-w-none lg:w-auto lg:h-[90vh] h-auto object-contain select-none drop-shadow-[0_8px_40px_rgba(229,9,20,0.35)]"
          />
        </div>

        {/* Right: content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Logo */}
          <Link href={home} className="mb-8 inline-flex items-center gap-2.5">
            <img src="/logo-64.webp" alt="Callacy AI" width={36} height={36} className="h-9 w-9" />
            <span className="text-2xl font-semibold tracking-tight">Callacy AI</span>
          </Link>

          <h1 className="select-none text-[90px] sm:text-[130px] font-black leading-none tracking-tighter bg-gradient-to-b from-red-500 via-red-600 to-rose-800 bg-clip-text text-transparent drop-shadow-[0_8px_40px_rgba(229,9,20,0.35)]">
            404
          </h1>

          <h2 className="mt-2 text-2xl sm:text-3xl font-bold">This page took a wrong turn</h2>
          <p className="mt-3 max-w-md text-base text-gray-500 dark:text-gray-400 leading-relaxed">
            The page you're looking for doesn't exist or may have moved. Let's get you back to answering calls.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-center gap-3">
            <Link
              href={home}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-transform hover:scale-105 active:scale-95"
            >
              Back to Home →
            </Link>
            <Link
              href={solutions}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 dark:border-white/15 px-8 py-3.5 text-sm font-semibold text-black dark:text-white transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
            >
              Explore Solutions
            </Link>
          </div>

          {/* Quick links */}
          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href={industries} className="hover:text-red-600 transition-colors">Industries</Link>
            <span className="text-gray-300 dark:text-gray-700">•</span>
            <Link href={pricing} className="hover:text-red-600 transition-colors">Pricing</Link>
            <span className="text-gray-300 dark:text-gray-700">•</span>
            <Link href={blog} className="hover:text-red-600 transition-colors">Blog</Link>
            <span className="text-gray-300 dark:text-gray-700">•</span>
            <Link href={contact} className="hover:text-red-600 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sk({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div style={style} className={`animate-pulse rounded-md bg-slate-200 dark:bg-slate-700 ${className ?? ""}`} />
  );
}

function PageLoader() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Nav skeleton */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <Sk className="w-8 h-8 rounded-lg" />
            <Sk className="w-24 h-5" />
          </div>
          <div className="hidden md:flex items-center gap-6">
            {[80, 72, 56, 64, 48, 56].map((w, i) => (
              <Sk key={i} className={`h-4 w-${w < 60 ? "[48px]" : "[80px]"}`} style={{ width: w }} />
            ))}
          </div>
          <div className="hidden md:flex gap-3">
            <Sk className="w-20 h-9 rounded-md" />
            <Sk className="w-24 h-9 rounded-md" />
          </div>
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Sk className="w-32 h-6 rounded-full" />
              <div className="space-y-3">
                <Sk className="h-12 w-full rounded-xl" />
                <Sk className="h-12 w-4/5 rounded-xl" />
                <Sk className="h-12 w-3/5 rounded-xl" />
              </div>
              <div className="space-y-2">
                <Sk className="h-5 w-full rounded" />
                <Sk className="h-5 w-11/12 rounded" />
                <Sk className="h-5 w-3/4 rounded" />
              </div>
              <div className="flex gap-4 pt-2">
                <Sk className="w-36 h-12 rounded-md" />
                <Sk className="w-32 h-12 rounded-md" />
              </div>
              {/* Trust badges */}
              <div className="flex gap-4 pt-2">
                {[1, 2, 3].map((i) => (
                  <Sk key={i} className="w-24 h-8 rounded-full" />
                ))}
              </div>
            </div>
            {/* Phone/image placeholder */}
            <div className="hidden lg:flex justify-center">
              <Sk className="w-72 h-[480px] rounded-3xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="py-6 border-y border-slate-100 dark:border-slate-800">
        <div className="flex gap-8 px-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Sk key={i} className="w-28 h-6 rounded shrink-0" />
          ))}
        </div>
      </div>

      {/* Feature cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12 space-y-3">
          <Sk className="w-40 h-6 rounded-full mx-auto" />
          <Sk className="w-80 h-10 rounded-xl mx-auto" />
          <Sk className="w-64 h-5 rounded mx-auto" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-100 dark:border-slate-800 p-6 space-y-4">
              <Sk className="w-12 h-12 rounded-xl" />
              <Sk className="w-3/4 h-6 rounded" />
              <div className="space-y-2">
                <Sk className="h-4 w-full rounded" />
                <Sk className="h-4 w-5/6 rounded" />
                <Sk className="h-4 w-4/6 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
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

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);
  return null;
}

function LangManager() {
  const [location] = useLocation();
  useEffect(() => {
    const lang =
      location.startsWith("/au") ? "en-AU" :
      location.startsWith("/uk") ? "en-GB" :
      location.startsWith("/nz") ? "en-NZ" :
      location.startsWith("/ca") ? "en-CA" :
      "en-US";
    document.documentElement.lang = lang;
  }, [location]);
  return null;
}

function DeferredToaster() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mount = () => setMounted(true);
    const timeout = window.setTimeout(mount, 2000);
    window.addEventListener("pointerdown", mount, { once: true, passive: true });
    window.addEventListener("keydown", mount, { once: true });

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("pointerdown", mount);
      window.removeEventListener("keydown", mount);
    };
  }, []);

  if (!mounted) return null;
  return <Suspense fallback={null}><Toaster /></Suspense>;
}

/* The site-wide red bloom (see `.dark body::before` in index.css) sits behind
   every page. Articles are long-form reading and the wash over the header and
   hero is a distraction there, so blog routes carry a flag that switches it
   off. Done by route rather than inside BlogHero, because 32 of the 171 posts
   do not use that component. */
function BloomManager() {
  const [location] = useLocation();
  useEffect(() => {
    const isBlog = /^\/(?:[a-z]{2}\/)?blog(?:\/|$)/.test(location);
    /* Pages that paint their own background wash suppress the site-wide bloom
       too, otherwise the two reds stack into a haze across the top. */
    const ownsBackdrop = /^\/(?:[a-z]{2}\/)?industries(?:\/|$)/.test(location);
    document.documentElement.classList.toggle("no-site-bloom", isBlog || ownsBackdrop);
    return () => document.documentElement.classList.remove("no-site-bloom");
  }, [location]);
  return null;
}

export default function App() {
  const [location] = useLocation();
  return (
    <>
      <BloomManager />
      <CanonicalManager />
      <ScrollToTop />
      <LangManager />
      {/* Keyed by location so a chunk-load failure on one route doesn't wedge
          the boundary — navigating elsewhere remounts it and recovers. */}
      <ErrorBoundary key={location}>
      <Suspense fallback={<PageLoader />}>
        <Switch>
          {/* Main Core Viewports */}
          <Route path="/">{() => <Landing countryConfig={COUNTRY_CONFIGS.us} />}</Route>
          <Route path="/uk">{() => <UkLanding countryConfig={COUNTRY_CONFIGS.uk} />}</Route>
          <Route path="/au">{() => <Landing countryConfig={COUNTRY_CONFIGS.au} />}</Route>
          <Route path="/nz">{() => <NzLanding countryConfig={COUNTRY_CONFIGS.nz} />}</Route>
          <Route path="/ca">{() => <CaLanding countryConfig={COUNTRY_CONFIGS.ca} />}</Route>

          <Route path="/how-it-works">{() => <HowItWorksPage />}</Route>
          <Route path="/uk/how-it-works">{() => <HowItWorksPage />}</Route>
          <Route path="/au/how-it-works">{() => <HowItWorksPage />}</Route>
          <Route path="/ca/how-it-works">{() => <HowItWorksPage />}</Route>
          <Route path="/nz/how-it-works">{() => <HowItWorksPage />}</Route>

          <Route path="/comparison">{() => <ComparisonPage />}</Route>
          <Route path="/comparison/callacy-vs-smith-ai">{() => <CallacyVsSmithAiComparison />}</Route>
          <Route path="/comparison/callacy-vs-dialzara">{() => <CallacyVsDialzaraComparison />}</Route>
          <Route path="/comparison/callacy-vs-nexa">{() => <CallacyVsNexaComparison />}</Route>
          <Route path="/comparison/callacy-vs-rosie-ai">{() => <CallacyVsRosieAiComparison />}</Route>
          <Route path="/comparison/callacy-vs-my-ai-front-desk">{() => <CallacyVsMyAiFrontDeskComparison />}</Route>
          <Route path="/comparison/callacy-vs-synthflow-ai">{() => <CallacyVsSynthflowAiComparison />}</Route>
          <Route path="/comparison/callacy-vs-avoca">{() => <CallacyVsAvocaComparison />}</Route>
          <Route path="/comparison/callacy-vs-callbird-ai">{() => <CallacyVsCallBirdAiComparison />}</Route>
          <Route path="/comparison/callacy-vs-goodcall">{() => <CallacyVsGoodcallComparison2 />}</Route>
          <Route path="/comparison/callacy-vs-ringcentral-ai-receptionist">{() => <CallacyVsRingCentralAiReceptionistComparison />}</Route>
          <Route path="/comparison/callacy-vs-quo">{() => <CallacyVsQuoComparison />}</Route>
          <Route path="/comparison/callacy-vs-posh">{() => <CallacyVsPoshComparison />}</Route>
          <Route path="/comparison/callacy-vs-clara-ai-receptionist">{() => <CallacyVsClaraAiComparison />}</Route>
          <Route path="/comparison/callacy-vs-upfirst">{() => <CallacyVsUpfirstComparison />}</Route>
          <Route path="/comparison/callacy-vs-ruby-receptionists">{() => <CallacyVsRubyComparison />}</Route>
          <Route path="/comparison/callacy-vs-phonely">{() => <CallacyVsPhonelyComparison />}</Route>
          <Route path="/comparison/callacy-vs-numa">{() => <CallacyVsNumaComparison />}</Route>
          <Route path="/comparison/callacy-vs-welco">{() => <CallacyVsWelcoComparison />}</Route>
          <Route path="/comparison/callacy-vs-grasshopper">{() => <CallacyVsGrasshopperComparison />}</Route>
          <Route path="/comparison/callacy-vs-answerforce">{() => <CallacyVsAnswerForceComparison />}</Route>
          <Route path="/comparison/callacy-vs-justcall">{() => <CallacyVsJustCallComparison />}</Route>
          <Route path="/comparison/callacy-vs-allo">{() => <CallacyVsAlloComparison />}</Route>
          <Route path="/comparison/callacy-vs-abby-connect">{() => <CallacyVsAbbyConnectComparison />}</Route>
          <Route path="/comparison/callacy-vs-answering-legal">{() => <CallacyVsAnsweringLegalComparison />}</Route>
          <Route path="/comparison/callacy-vs-lex-reception">{() => <CallacyVsLexReceptionComparison />}</Route>
          <Route path="/alternative/:slug">{(params) => <AlternativePage slug={params.slug} />}</Route>
          <Route path="/comparison/callacy-vs-dialzara">{() => <CallacyVsDialzaraComparison />}</Route>
          <Route path="/uk/comparison">{() => <ComparisonPage />}</Route>
          <Route path="/au/comparison">{() => <ComparisonPage />}</Route>
          <Route path="/ca/comparison">{() => <ComparisonPage />}</Route>
          <Route path="/nz/comparison">{() => <ComparisonPage />}</Route>

          <Route path="/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.us} />}</Route>
          <Route path="/au/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.au} />}</Route>
          <Route path="/uk/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.uk} />}</Route>
          <Route path="/nz/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.nz} />}</Route>
          <Route path="/ca/pricing">{() => <PricingPage countryConfig={COUNTRY_CONFIGS.ca} />}</Route>

          {/* Core Static Sub-Pages */}
          <Route path="/au/about">{() => <AboutPage />}</Route>
          <Route path="/about">{() => <UsAboutus />}</Route>
          <Route path="/uk/about">{() => <UkAboutus />}</Route>
          <Route path="/uk/contact">{() => <UkContactus />}</Route>
          <Route path="/contact-us">{() => <UsContactus />}</Route>
          <Route path="/case-studies/brown-bear-callacy">{() => <BrownBearCallacyCaseStudy />}</Route>
          <Route path="/case-studies/master-locksmith-oxnard-callacy">{() => <MasterLocksmithOxnardCaseStudy />}</Route>
          <Route path="/case-studies/moser-motors-callacy">{() => <MoserMotorsCaseStudy />}</Route>
          <Route path="/case-studies/damian-eales-callacy">{() => <DamianEalesCaseStudy />}</Route>
          <Route path="/case-studies/laurie-branch-callacy">{() => <LaurieBranchCaseStudy />}</Route>
          <Route path="/case-studies/david-lavender-callacy">{() => <DavidLavenderCaseStudy />}</Route>
          <Route path="/testimonials">{() => <TestimonialsPage />}</Route>
          <Route path="/case-studies">{() => <CaseStudiesPage />}</Route>
          <Route path="/affiliates">{() => <AffiliatesPage />}</Route>
          <Route path="/careers">{() => <CareersPage />}</Route>
          <Route path="/au/careers">{() => <CareersPage />}</Route>
          <Route path="/au/contact">{() => <ContactPage />}</Route>
          
          {/* Compliance & Legal Chunks */}
          <Route path="/au/privacy">{() => <PrivacyPage />}</Route>
          <Route path="/privacy">{() => <UsPrivacy />}</Route>
          <Route path="/security">{() => <UsSecurity />}</Route>
          <Route path="/gdpr">{() => <UsGdpr />}</Route>
          <Route path="/cookies">{() => <UsCookies />}</Route>
          <Route path="/au/terms">{() => <TermsPage />}</Route>
          <Route path="/au/security">{() => <SecurityPage />}</Route>
          <Route path="/au/gdpr">{() => <GDPRPage />}</Route>
          <Route path="/au/cookies">{() => <CookiesPage />}</Route>
          <Route path="/terms">{() => <USTermsPage />}</Route>
          <Route path="/account-deletion">{() => <AccountDeletionPage />}</Route>
          <Route path="/zoom-integration">{() => <ZoomIntegrationPage />}</Route>

          {/* Docs Viewports */}
          <Route path="/docs">{() => <USDocsPage     />}</Route>
          <Route path="/au/docs">{() => <DocsPage />}</Route>
          <Route path="/uk/docs">{() => <DocsPage />}</Route>
{/*  */}
          <Route path="/missed-call-automation">{() => <USmissedCall />}</Route>
          <Route path="/voice-workflow-automation">{() => <USworkflow />}</Route>
          <Route path="/white-label-ai-calling">{() => <USWhitelabel />}</Route>

          {/* Dynamic Marketing & Solution Directories */}
          <Route path="/au/solutions">{() => <SolutionPage />}</Route>
          <Route path="/solutions">{() => <UsSolutions />}</Route>
          <Route path="/solutions/ai-phone-answering">{() => <UsaIPhoneAnsweringPage />}</Route>
          <Route path="/solutions/ai-outbound-calling">{() => <UsAIOutboundPage />}</Route>
          <Route path="/solutions/ai-appointment-booking">{() => <UsAIAppointmentBookingPage />}</Route>
          <Route path="/solutions/ai-lead-qualification">{() => <UsLead />}</Route>
          <Route path="/solutions/ai-customer-support">{() => <UsCustomer />}</Route>
          <Route path="/solutions/ai-workflow-automation">{() => <UsWorkflow />}</Route>
          <Route path="/solutions/ai-call-center">{() => <UsCallcenter />}</Route>
          <Route path="/solutions/ai-communication-platform">{() => <AiCommunication />}</Route>
          <Route path="/solutions/ai-custom-agents">{() => <UsCallagent />}</Route>
          <Route path="/solutions/ai-receptionist">{() => <AIreceptionistUs />}</Route>
          <Route path="/solutions/ai-text-messaging">{() => <UStext />}</Route>
          <Route path="/solutions/call-transcripts">{() => <UScallTranscript />}</Route>
          <Route path="/solutions/live-call-transfers">{() => <USlivecall />}</Route>
          <Route path="/solutions/smart-scheduling">{() => <USsmart />}</Route>
           <Route path="/solutions/jobs-manager">{() => <USjob />}</Route>
           <Route path="/solutions/automated-quoting">{() => <USquoting />}</Route>
           <Route path="/solutions/multilingual-support">{() => <USmultilngual />}</Route>
          <Route path="/solutions/automated-invoicing">{() => <USinvoice />}</Route>
          <Route path="/solutions/automated-email">{() => <USemail />}</Route>
          <Route path="/solutions/train-your-agent">{() => <UsTrainAgent />}</Route>          
          <Route path="/solutions/customer-crm">{() => <UScrm />}</Route>     
          <Route path="/solutions/analytics-dashboard">{() => <UsAnalytics />}</Route>  
          <Route path="/solutions/api-integrations">{() => <UsIntegrations />}</Route>   
          {/* <Route path="/solutions/ai-text-messaging">{() => <AITextMessaging />}</Route> */}
          <Route path="/solutions/ai-crm-platform">{() => <UsCrm />}</Route>
          {/* <Route path="/au/solution/:slug">{() => <NewSolution countryconfig='au' />}</Route> */}
          {/* <Route path="/solution/:slug">{() => <NewSolution countryconfig='us' />}</Route> */}
          <Route path="/au/solutions/ai-phone-answering">{() => <AUSolutions />}</Route>
          <Route path="/au/solutions/ai-outbound-calling">{() => <AuOutbound />}</Route>
          <Route path="/au/solutions/ai-appointment-booking">{() => <AuAppointment />}</Route>
          <Route path="/au/solutions/ai-lead-qualification">{() => <AUlead />}</Route>
          <Route path="/au/solutions/ai-customer-support">{() => <AUcustomer />}</Route>
          <Route path="/au/solutions/ai-workflow-automation">{() => <AUaiWorkflow />}</Route>
          <Route path="/au/solutions/ai-crm-platform">{() => <AUcrm />}</Route>
          <Route path="/au/solutions/ai-call-center">{() => <AIcallcenter />}</Route>
          <Route path="/au/solutions/ai-custom-agents">{() => <AUCustom />}</Route>
          <Route path="/au/solutions/ai-communication-platform">{() => <AUcommunication />}</Route>
         <Route path="/au/solutions/ai-phone-receptionist">{() => <AIPhoneAnsweringPage />}</Route>
         <Route path="/au/solutions/live-call-transfer">{() => <AUlive />}</Route>
         <Route path="/au/solutions/call-transcript">{() => <AUCall />}</Route>
         <Route path="/au/solutions/smart-scheduling">{() => <AUsmart />}</Route>
         <Route path="/au/solutions/jobs-manager">{() => <AUjob />}</Route>
         <Route path="/au/solutions/automated-invoicing">{() => <AUinvoice />}</Route>
         <Route path="/au/solutions/automated-quoting">{() => <AUQuoting />}</Route>
         <Route path="/au/solutions/multilingual-support">{() => <AUMultingual />}</Route>
         <Route path="/au/solutions/api-integrations">{() => <AUIntegrations />}</Route>
         <Route path="/au/solutions/analytics-dashboard">{() => <AUAnalytics />}</Route>
         <Route path="/au/solutions/train-your-agent">{() => <AUTrainAgent />}</Route>
         <Route path="/au/solutions/customer-crm">{() => <AUCrm />}</Route>
         <Route path="/au/solutions/automated-email">{() => <AUAutoEmail />}</Route>
         <Route path="/au/solutions/ai-receptionist">{() => <AUreceptionist />}</Route>
         {/* <Route path="/au/solution/:slug">{() => <AIPhoneAnsweringPage />}</Route> */}
          {/* <Route path="/solution/:slug">{() => <AIPhoneAnsweringPage />}</Route> */}
          {/* Industry Vertical Routing */}
          <Route path="/au/industries">{() => <IndustriesPage />}</Route>
          <Route path="/industries">{() => <UsIndustries />}</Route>
          <Route path="/au/industries/gas-fitter">{() => <AUgasfitters />}</Route>
          <Route path="/au/industries/ac-technician">{() => <AUactechnician />}</Route>
          <Route path="/au/industries/healthcare">{() => <HealthcareIndustryPage />}</Route>
          <Route path="/au/industries/chiropractor">{() => <AUChiropractor />}</Route>
          <Route path="/au/industries/financial-services">{() => <Financial />}</Route>
          <Route path="/au/industries/legal">{() => <Legal />}</Route>
          <Route path="/au/industries/e-commerce">{() => <Auecommerce />}</Route>
          <Route path="/au/industries/podiatrist">{() => <AUPodiatrist />}</Route>
          <Route path="/au/industries/hospital-travel">{() => <Auhospital />}</Route>
          <Route path="/au/industries/tradies">{() => <Tradies />}</Route>
          <Route path="/au/industries/car-dealership">{() => <AUcardealer />}</Route>
          <Route path="/au/industries/automative">{() => <AuAutomative/>}</Route>
          <Route path="/au/industries/government">{() => <AuGovernment/>}</Route>
          <Route path="/au/industries/physiotherapist">{() => <AUPhysiotherapist/>}</Route>
          <Route path="/au/industries/tire-shop-owner">{() => <AUtireshop/>}</Route>
          <Route path="/au/industries/car-wash">{() => <AUCarshop/>}</Route>
          <Route path="/au/industries/plumbing">{() => <AUplumbing />}</Route>
          <Route path="/au/industries/electrician">{() => <AUElectrician />}</Route>
          <Route path="/au/industries/roofing">{() => <AURoofing />}</Route>
          <Route path="/industries/medical-clinic">{() => <USmedical />}</Route>
         <Route path="/au/industries/education">{() => <AUEducation />}</Route>
          <Route path="/au/industries/vet">{() => <AUvet />}</Route>
         <Route path="/au/industries/hvac">{() => <AUhvac/>}</Route>
         <Route path="/au/industries/medical-clinic">{() => <AUMedicalClinic/>}</Route>
         <Route path="/au/industries/dental">{() => <AUdental />}</Route>
          <Route path="/au/industries/real-estate">{() => <RealEsate />}</Route>
          <Route path="/au/industries/automotive">{() => <Automotive />}</Route>
           <Route path="/au/industries/security">{() => <Ausecurity />}</Route>
          <Route path="/au/industries/locksmith">{() => <AUlocksmith />}</Route>
{/* uk  industries */}
      <Route path="/uk/industries/hvac">{() => <UkHvac/>}</Route>
      <Route path="/uk/industries/plumbing">{() => <UkPlumbing/>}</Route>
      <Route path="/uk/industries/electrician">{() => <UkElectrician/>}</Route>
     <Route path="/uk/industries/roofing">{() => <Ukroofing />}</Route>
     <Route path="/uk/industries/tire-shop-owner">{() => <Uktyre />}</Route>
     <Route path="/uk/industries/car-wash">{() => <Ukcarwash/>}</Route>
     <Route path="/uk/industries/dental">{() => <Ukdental />}</Route>
    <Route path="/uk/industries/podiatrist">{() => <UkPodiatrist />}</Route>
       <Route path="/uk/industries/chiropractor">{() => <Ukchiropactor />}</Route>
         <Route path="/uk/industries/physiotherapist">{() => <UkPhysiotherapist/>}</Route>
<Route path="/uk/industries/vet">{() => <UkVet/>}</Route>
      <Route path="/uk/industries/financial-services">{() => <UkFinancial/>}</Route>
      <Route path="/uk/industries/recruitment-hr">{() => <UkHr/>}</Route>
      <Route path="/uk/industries/medical-clinic">{() => <UkMedical/>}</Route>
      <Route path="/uk/industries/education">{() => <UkEducation/>}</Route>
      <Route path="/uk/industries/real-estate">{() => <UkRealEstate/>}</Route>
      <Route path="/uk/industries/legal">{() => <UkLaw/>}</Route>
      <Route path="/uk/industries/restaurants">{() => <UkRestaurants/>}</Route>
      <Route path="/uk/industries/salon-and-spa">{() => <UkSalon/>}</Route>
      <Route path="/uk/industries/mechanic-shop">{() => <UkMechanic/>}</Route>
      <Route path="/uk/industries/healthcare">{() => <UkHealthcare/>}</Route>
      <Route path="/uk/industries/locksmith">{() => <UkLocksmith/>}</Route>
      <Route path="/uk/industries/insurance">{() => <UkInsurance/>}</Route>
      <Route path="/uk/industries/government">{() => <UKGovernment/>}</Route>

      <Route path="/uk/industries/hospital-travel">{() => <UKtravel/>}</Route>
      <Route path="/uk/industries/automotive">{() => <UkAutomotive/>}</Route>
      <Route path="/uk/industries/tradies">{() => <UkTradies/>}</Route>
      <Route path="/uk/industries/car-dealership">{() => <UkCarDealership/>}</Route>

      {/* UK Solutions */}
      <Route path="/uk/solutions">{() => <SolutionPage />}</Route>
      <Route path="/uk/solutions/ai-receptionist">{() => <UkSolReceptionist/>}</Route>
      <Route path="/uk/solutions/ai-phone-answering">{() => <UkSolPhoneAnswering/>}</Route>
      <Route path="/uk/solutions/ai-outbound-calling">{() => <UkSolOutbound/>}</Route>
      <Route path="/uk/solutions/ai-appointment-booking">{() => <UkSolAppointment/>}</Route>
      <Route path="/uk/solutions/ai-lead-qualification">{() => <UkSolLead/>}</Route>
      <Route path="/uk/solutions/ai-customer-support">{() => <UkSolCustomerSupport/>}</Route>
      <Route path="/uk/solutions/ai-workflow-automation">{() => <UkSolWorkflow/>}</Route>
      <Route path="/uk/solutions/ai-crm-platform">{() => <UkSolCrmPlatform/>}</Route>
      <Route path="/uk/solutions/ai-call-center">{() => <UkSolCallCenter/>}</Route>
      <Route path="/uk/solutions/ai-custom-agents">{() => <UkSolCustomAgents/>}</Route>
      <Route path="/uk/solutions/ai-communication-platform">{() => <UkSolCommunication/>}</Route>
      <Route path="/uk/solutions/ai-text-messaging">{() => <UkSolTextMessaging/>}</Route>
      <Route path="/uk/solutions/automated-email">{() => <UkSolEmail/>}</Route>
      <Route path="/uk/solutions/smart-scheduling">{() => <UkSolSmartScheduling/>}</Route>
      <Route path="/uk/solutions/customer-crm">{() => <UkSolCustomerCrm/>}</Route>
      <Route path="/uk/solutions/train-your-agent">{() => <UkSolTrainAgent/>}</Route>
      <Route path="/uk/solutions/live-call-transfers">{() => <UkSolLiveTransfer/>}</Route>
      <Route path="/uk/solutions/jobs-manager">{() => <UkSolJobsManager/>}</Route>
      <Route path="/uk/solutions/automated-invoicing">{() => <UkSolInvoicing/>}</Route>
      <Route path="/uk/solutions/automated-quoting">{() => <UkSolQuoting/>}</Route>
      <Route path="/uk/solutions/analytics-dashboard">{() => <UkSolAnalytics/>}</Route>
      <Route path="/uk/solutions/api-integrations">{() => <UkSolIntegrations/>}</Route>
      <Route path="/uk/solutions/multilingual-support">{() => <UkSolMultilingual/>}</Route>
      <Route path="/uk/solutions/call-transcripts">{() => <UkSolCallTranscript/>}</Route>


         <Route path="/industries/physiotherapist">{() => <USphysiotherapist />}</Route>
         <Route path="/industries/vet">{() => <USVet/>}</Route>
         <Route path="/industries/car-wash">{() => <UsCarshop/>}</Route>
         <Route path="/industries/car-dealership">{() => <USCar />}</Route>
          <Route path="/industries/healthcare">{() => <UsHealthcare />}</Route>
          <Route path="/industries/tradies">{() => <UStradies />}</Route>
          <Route path="/industries/podiatrist">{() => <USPodiatrist />}</Route>
          <Route path="/au/industries/recruitment-hr">{() => <Auhr />}</Route>
          <Route path="/au/industries/mechanic-shop">{() => <AUMechanic />}</Route>
          <Route path="/industries/education">{() => <UsEducation />}</Route>
          <Route path="/industries/plumbing">{() => <UsPlumbing />}</Route>
          <Route path="/industries/real-estate">{() => <UsRealestate />}</Route>
          <Route path="/industries/hvac">{() => <UsHavc />}</Route>
          <Route path="/industries/law-firm">{() => <UsLaw />}</Route>
          <Route path="/industries/restaurants">{() => <Resturant />}</Route>
          <Route path="/industries/automotive">{() => <UsAuto />}</Route>
          <Route path="/industries/salon-and-spa">{() => <UsSpa />}</Route>
          <Route path="/industries/electrician">{() => <UsElectrician />}</Route>
          <Route path="/industries/locksmith">{() => <Locksmith />}</Route>
          <Route path="/industries/dental">{() => <USDental />}</Route>
          <Route path="/industries/roofing">{() => <USroofing />}</Route>
          <Route path="/industries/insurance">{() => <USinsurance />}</Route>
          <Route path="/industries/chiropractor">{() => <USChiropractor />}</Route>
          <Route path="/industries/mechanic-shop">{() => <UsMechanic />}</Route>
          <Route path="/industries/tire-shop-owner">{() => <Ustireshop/>}</Route>
          {/* <Route path="/au/industry/:slug">{() => <ServicesType />}</Route> */}
          {/* <Route path="/industry/:slug">{() => <ServicesType />}</Route> */}
          {/* Blogs Content Matrix Chunks */}
          <Route path="/au/blog">{() => <Blog />}</Route>
          <Route path="/au/blog-test">{() => <BlogEmbedTest />}</Route>
          <Route path="/resources">{() => <UsBlog />}</Route>
          {/* Industry Guides retired — pages kept in src/pages/ for later revival.
              <Route path="/guide">{() => <Guide />}</Route>
              <Route path="/guides/:industry">{(params) => <IndustryGuidePage slug={params.industry} />}</Route>
              <Route path="/guides/:industry/:blog">{(params) => <IndustryGuideArticle industry={params.industry} blog={params.blog} />}</Route>
          */}
          <Route path="/for-agents">{() => <ForAiAgents />}</Route>
          {/* /blog is the full article index; /resources groups the same catalogue
              by industry and content type. Posts live at /blog/<slug>. */}
          <Route path="/blog">{() => <BlogIndex />}</Route>
          <Route path="/trending">{() => <TrendingPage />}</Route>
          <Route path="/us-iran-war-supply-chain-disruption-outbound-ai">{() => <USIranWarSupplyChain />}</Route>
          <Route path="/rising-fuel-prices-iran-war-ai-receptionists">{() => <RisingFuelPricesIranWar />}</Route>
          <Route path="/area-code">{() => <AreaCodePage />}</Route>
          <Route path="/area-code/303-denver-co">{() => <AreaCodeDetail code="303" />}</Route>
          <Route path="/area-code/415-san-francisco-ca">{() => <AreaCodeDetail code="415" />}</Route>
          <Route path="/area-code/617-boston-ma">{() => <AreaCodeDetail code="617" />}</Route>
          <Route path="/area-code/857-boston-ma">{() => <AreaCodeDetail code="857" />}</Route>
          <Route path="/area-code/202-washington-dc">{() => <AreaCodeDetail code="202" />}</Route>
          <Route path="/area-code/214-dallas-tx">{() => <AreaCodeDetail code="214" />}</Route>
          <Route path="/area-code/713-houston-tx">{() => <AreaCodeDetail code="713" />}</Route>
          <Route path="/area-code/215-philadelphia-pa">{() => <AreaCodeDetail code="215" />}</Route>
          <Route path="/area-code/206-seattle-wa">{() => <AreaCodeDetail code="206" />}</Route>
          <Route path="/area-code/212-manhattan-ny">{() => <AreaCodeDetail code="212" />}</Route>
          <Route path="/area-code/312-chicago-il">{() => <AreaCodeDetail code="312" />}</Route>
          <Route path="/area-code/213-los-angeles-ca">{() => <AreaCodeDetail code="213" />}</Route>
          <Route path="/area-code/305-miami-fl">{() => <AreaCodeDetail code="305" />}</Route>
          <Route path="/area-code/404-atlanta-ga">{() => <AreaCodeDetail code="404" />}</Route>
         <Route path="/area-code/315-syracuse-ny">{() => <AreaCodeDetail code="315" />}</Route>
          <Route path="/area-code/939-san-juan-pr">{() => <AreaCodeDetail code="939" />}</Route>
          <Route path="/area-code/203-bridgeport-ct">{() => <AreaCodeDetail code="203" />}</Route>
          <Route path="/area-code/218-duluth-mn">{() => <AreaCodeDetail code="218" />}</Route>
          <Route path="/area-code/785-topeka-ks">{() => <AreaCodeDetail code="785" />}</Route>
          <Route path="/area-code/507-rochester-mn">{() => <AreaCodeDetail code="507" />}</Route>
          <Route path="/area-code/740-southeastern-oh">{() => <AreaCodeDetail code="740" />}</Route>
          <Route path="/area-code/618-southern-il">{() => <AreaCodeDetail code="618" />}</Route>
          <Route path="/area-code/989-Saginaw-MI">{() => <AreaCodeDetail code="989" />}</Route>
          <Route path="/area-code/216-cleveland-oh">{() => <AreaCodeDetail code="216" />}</Route>
          <Route path="/area-code/567-toledo-oh">{() => <AreaCodeDetail code="567" />}</Route>
          <Route path="/area-code/:code">{(params) => <AreaCodeDetail code={params.code} />}</Route>
          <Route path="/au/blog/ai-receptionist-medical-practice-sydney">{() => <AIReceptionistMedicalPracticeSydney />}</Route>
          <Route path="/au/blog/the-anatomy-of-an-ai-phone-agent">{() => <TheAnatomyOfAIPhoneAgent />}</Route>
          <Route path="/au/blog/how-ai-phone-agents-handle-multiple-calls">{() => <HowAIPhoneAgentsHandleMultipleCalls />}</Route>
          <Route path="/au/blog/stop-outbound-calls-spam-ai-phone-agents">{() => <StopOutboundCallsSpam />}</Route>
          <Route path="/au/blog/agentic-ai-handling-calls-without-human-help">{() => <AgenticAIHandlingCalls />}</Route>
          <Route path="/au/blog/ai-phone-agents-ultimate-guide-scaling-business-calls">{() => <AIPhoneAgentsUltimateGuide />}</Route>
          <Route path="/au/blog/ai-receptionists-vs-human-employees-business-growth">{() => <AIReceptionistsVsHumanEmployees />}</Route>
          <Route path="/au/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai">{() => <HealthcareLegalRealEstateAutomateAppointments />}</Route>
          <Route path="/au/blog/types-of-ai-agents-and-how-to-choose">{() => <TypesOfAIAgentsAndHowToChoose />}</Route>
          <Route path="/au/blog/how-voice-ai-powers-smarter-call-management-for-receptionists">{() => <HowVoiceAIPowersSmarterCallManagementForReceptionists />}</Route>
          <Route path="/au/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies">{() => <FiftyKCustomBuildOr97WhiteLabel />}</Route>
          <Route path="/au/blog/ai-agents-customer-service">{() => <AIAgentsInModernCustomerSupport />}</Route>
          <Route path="/au/blog/ai-agents-in-modern-customer-support">{() => <AIAgentsInModernCustomerSupport />}</Route>
          <Route path="/au/blog/ai-call-monitoring-quality-call-automation-platforms">{() => <AICallMonitoringQualityCallAutomationPlatforms />}</Route>
          <Route path="/au/blog/callacy-ai-intelligent-phone-workflows">{() => <CallacyAIIntelligentPhoneWorkflows />}</Route>
          <Route path="/au/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026">{() => <TheUltimateWhiteLabelVoiceAIChecklist />}</Route>
          <Route path="/au/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook">{() => <HowToSellAIVoiceAgents />}</Route>
          <Route path="/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared">{() => <AnsweringServiceCostVsAIPhoneAgents />}</Route>
          <Route path="/au/blog/traditional-systems-vs-callacy-ai-solutions">{() => <TraditionalSystemsVsCallacyAI />}</Route>
          <Route path="/au/blog/how-to-build-ai-receptionists">{() => <HowToBuildAIReceptionists />}</Route>
          <Route path="/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers">{() => <HowAIReceptionistsHelpHospitals />}</Route>
          <Route path="/au/blog/how-to-learn-ai-workflow-automation">{() => <HowtoLearnAIWorkflowAutomation />}</Route>
          <Route path="/au/blog/how-to-customize-ai-receptionist-for-your-business">{() => <HowToCustomizeAIReceptionist />}</Route>
          <Route path="/au/blog/ai-receptionist-medical-clinics-australia">{() => <AIReceptionistMedicalClinicsAU />}</Route>
          <Route path="/au/blog/ai-receptionist-vs-virtual-assistant-australia">{() => <AIReceptionistVsVirtualAssistantAU />}</Route>
          <Route path="/au/blog/ai-receptionist-australia-answers-every-call">{() => <AIReceptionistAustraliaAnswersEveryCall />}</Route>
          <Route path="/au/blog/best-ai-receptionist-for-small-business">{() => <BestAIReceptionistForSmallBusiness />}</Route>
          <Route path="/au/blog/virtual-receptionist-cost">{() => <VirtualReceptionistCost />}</Route>
          <Route path="/au/blog/ai-receptionist-financial-services">{() => <AIReceptionistFinancialServices />}</Route>
          <Route path="/au/blog/johnni-ai-alternatives-call-answering-service">{() => <JohnniAIAlternativesCallAnsweringService />}</Route>
          <Route path="/au/blog/cheapest-call-answering-service-small-business">{() => <CheapestCallAnsweringServiceSmallBusiness />}</Route>
          <Route path="/au/blog/answering-service-alternative-under-30-per-month">{() => <AnsweringServiceAlternativeUnder30PerMonth />}</Route>
          <Route path="/au/blog/quote-followups-ai-australian-tradies">{() => <QuoteFollowupsAIAustralianTradies />}</Route>
          <Route path="/au/blog/ai-receptionist-small-business">{() => <AIReceptionistSmallBusiness />}</Route>
          <Route path="/au/blog/best-ai-receptionist-tradies">{() => <BestAIReceptionistTradies />}</Route>
          <Route path="/au/blog/ai-job-management-for-aussie-tradies">{() => <AIJobManagementForAussieTradies />}</Route>
          <Route path="/au/blog/ai-voice-agent-roofing-inbound-outbound-calls">{() => <AIVoiceAgentRoofingInboundOutboundCalls />}</Route>
          <Route path="/au/blog/why-ecommerce-customers-love-ai-receptionists">{() => <WhyEcommerceCustomersLoveAIReceptionists />}</Route>
          <Route path="/au/blog/automate-hvac-booking-emergency-calls">{() => <AutomateHVACBookingEmergencyCalls />}</Route>
          <Route path="/au/blog/ai-voice-agents-government-citizen-support">{() => <AIVoiceAgentsGovernmentCitizenSupport />}</Route>
          <Route path="/au/blog/how-ai-voice-assistants-work-government-sector">{() => <HowAIVoiceAssistantsWorkGovernmentSector />}</Route>
          <Route path="/au/blog/hvac-technicians-scheduling-ai-booking">{() => <HvacTechniciansSchedulingAIBooking />}</Route>
          <Route path="/au/blog/inbound-vs-outbound-ai-calling-small-business-guide">{() => <InboundVsOutboundAICallingSmallBusinessGuide />}</Route>
          <Route path="/au/blog/automating-outbound-ai-call-workflows-lead-follow-up">{() => <AutomatingOutboundAICallWorkflowsLeadFollowUp />}</Route>
          <Route path="/au/blog/why-outbound-calls-fail-inbound-ai-fixes-it">{() => <WhyOutboundCallsFailInboundAIFixesIt />}</Route>
          <Route path="/au/blog/ai-automation-stops-bad-outbound-leads">{() => <AIAutomationStopsBadOutboundLeads />}</Route>
          <Route path="/au/blog/auto-filter-unqualified-outbound-leads-ai">{() => <AutoFilterUnqualifiedOutboundLeadsAI />}</Route>
          <Route path="/au/blog/gas-fitters-voice-ai-after-hours-calls">{() => <GasFittersVoiceAIAfterHoursCalls />}</Route>
          <Route path="/au/blog/ai-communication-platform-scales-inbound-outbound">{() => <AICommunicationPlatformScalesInboundOutbound />}</Route>
          <Route path="/au/blog/voice-ai-tradies-emergency-callouts">{() => <VoiceAITradiesEmergencyCallouts />}</Route>
          <Route path="/au/blog/qualify-emergency-leads-without-answering">{() => <QualifyEmergencyLeadsWithoutAnswering />}</Route>
          <Route path="/au/blog/best-ai-phone-answering-service">{() => <BestAIPhoneAnsweringService />}</Route>
          <Route path="/au/blog/what-is-an-ai-voice-agent">{() => <WhatIsAnAIVoiceAgent />}</Route>
          <Route path="/blog/best-ai-phone-call-agent-with-background-noise">{() => <BestAIPhoneCallAgentWithBackgroundNoise />}</Route>
          <Route path="/au/blog/ai-powered-scheduling-software">{() => <WhatIsAIPoweredSchedulingSoftware />}</Route>
          {/* <Route path="/au/blog/what-is-ai-powered-scheduling-software">{() => <WhatIsAIPoweredSchedulingSoftware />}</Route> */}
          <Route path="/blog/disadvantages-of-ai">{() => <FiveDisadvantagesOfAI />}</Route>
          <Route path="/blog/5-disadvantages-of-ai">{() => <FiveDisadvantagesOfAI />}</Route>
          <Route path="/blog/ai-outbound-calling-software-agent-software">{() => <AIOutboundCallingSoftwareAgent />}</Route>
          <Route path="/au/blog/ai-call-automation-in-australia">{() => <AICallAutomationInAustralia />}</Route>
          <Route path="/au/blog/best-ai-phone-agent-services-for-small-businesses">{() => <BestAIPhoneAgentServicesForSmallBusinesses />}</Route>
          <Route path="/au/blog/best-ai-receptionist-services-in-melbourne">{() => <BestAIReceptionistServicesInMelbourne />}</Route>
          <Route path="/au/blog/top-ai-receptionist-sydney">{() => <TopAIReceptionistSydney />}</Route>
          <Route path="/au/blog/ai-receptionists-work-in-australia">{() => <HowAIReceptionistsWorkAustralia />}</Route>
          <Route path="/au/blog/best-ai-for-business-integration-australia">{() => <Aublogbestaiforbusinessintegrationaustralia />}</Route>
          <Route path="/blog/what-is-the-best-ai-answering-service">{() => <WhatIsTheBestAIAnsweringService />}</Route>
          <Route path="/blog/best-ai-phone-answering-service">{() => <USBestAIPhoneAnsweringService />}</Route>
          <Route path="/blog/best-ai-receptionist-small-business-in-2026">{() => <USBestAIReceptionistSmallBusiness />}</Route>
          <Route path="/blog/conversion-rate-optimization">{() => <ConversionRateOptimization />}</Route>
          <Route path="/blog/how-to-build-ai-voice-agent">{() => <USHowToBuildAIVoiceAgent />}</Route>
          <Route path="/blog/ai-voice-agent-what-it-is-how-it-works">{() => <USAIVoiceAgentWhatItIs />}</Route>
          <Route path="/blog/best-hvac-ai-virtual-receptionists">{() => <BestHVACAIVirtualReceptionists />}</Route>
          <Route path="/resources/ai-receptionist-cost-medical-practice">{() => <AIReceptionistCostMedicalPractice />}</Route>
          <Route path="/blog/complete-guide-ai-inbound-outbound-calling-system">{() => <CompleteGuideAIInboundOutboundCallingSystem />}</Route>
          <Route path="/blog/why-outbound-calling-fails">{() => <WhyOutboundCallingFails />}</Route>
          <Route path="/blog/inbound-call-handling-strategies-better-customer-service">{() => <InboundCallHandlingStrategiesBetterCustomerService />}</Route>
          <Route path="/blog/inbound-calls-explained">{() => <InboundCallsExplained />}</Route>
          <Route path="/blog/automate-plumbing-answering-service-emergency-calls">{() => <AutomatePlumbingAnsweringServiceEmergencyCalls />}</Route>
          <Route path="/blog/after-hours-lead-capture-system-plumbers">{() => <AfterHoursLeadCaptureSystemPlumbers />}</Route>
          <Route path="/blog/capture-emergency-plumbing-leads">{() => <CaptureEmergencyPlumbingLeads />}</Route>
          <Route path="/blog/best-ai-receptionist-auto-locksmiths-vehicle-lockouts">{() => <BestAIReceptionistAutoLocksmithsVehicleLockouts />}</Route>
          <Route path="/blog/automated-vehicle-lockout-dispatch-ai">{() => <AutomatedVehicleLockoutDispatchAI />}</Route>
          <Route path="/blog/auto-locksmiths-handle-calls-mid-job-ai">{() => <AutoLocksmithsHandleCallsMidJobAI />}</Route>
          <Route path="/bsalog/automated-vehicle-lockout-dispatch-ai">{() => <AutomatedVehicleLockoutDispatchAI />}</Route>
          <Route path="/blog/setup-24-7-after-hours-call-dispatching-locksmith">{() => <SetupAfterHoursCallDispatchingLocksmith />}</Route>
          <Route path="/blog/what-are-the-best-ai-voice-agents">{() => <USWhatAreTheBestAIVoiceAgents />}</Route>
          <Route path="/blog/best-ai-voice-agents-small-business">{() => <USWhatAreTheBestAIVoiceAgents />}</Route>
          <Route path="/blog/best-ai-appointment-booking-healthcare">{() => <Aubloghowaireceptionistsworkaustralia />}</Route>
          <Route path="/blog/best-ai-scheduling-assistant-software">{() => <BestAISchedulingAssistantSoftware />}</Route>
          <Route path="/blog/ai-answering-features-for-insurance-agencies">{() => <AIAnsweringFeaturesForInsuranceAgencies />}</Route>
          <Route path="/blog/best-ai-agent-for-customer-service">{() => <BestAIAgentForCustomerService />}</Route>
          <Route path="/blog/best-ai-receptionist-law-firms">{() => <BestAIReceptionistLawFirms />}</Route>
          <Route path="/blog/best-ai-answering-for-home-service">{() => <BestAIAnsweringForHomeService />}</Route>
          <Route path="/blog/low-cost-virtual-receptionist">{() => <LowCostVirtualReceptionist />}</Route>
          <Route path="/blog/ai-answering-service-cost-per-month">{() => <AIAnsweringServiceCostPerMonth />}</Route>
          <Route path="/au/blog/top-ai-receptionist-software-for-hr-departments">{() => <TopAIReceptionistSoftwareForHRDepartments />}</Route>
          <Route path="/au/blog/how-to-choose-best-ai-receptionist-for-hr">{() => <HowToChooseBestAIReceptionistForHR />}</Route>
          <Route path="/au/blog/best-ai-practice-management-setup-solo-law-firm">{() => <BestAIPracticeManagementSoloLawFirm />}</Route>
          <Route path="/blog/best-ai-chatbot-shopify-customer-support">{() => <BestAIChatbotShopifyCustomerSupport />}</Route>
          <Route path="/blog/ai-powered-chatbots-help-businesses">{() => <AIPoweredChatbotsHelpBusinesses />}</Route>
          <Route path="/blog/7-common-cro-mistakes-silently-killing-your-sales">{() => <SevenCommonCROMistakes />}</Route>
          <Route path="/blog/handle-missed-calls-with-patients">{() => <HandleMissedCallsWithPatients />}</Route>
          <Route path="/blog/healthcare-automation-improve-systems">{() => <HealthcareAutomationImproveSystems />}</Route>
          <Route path="/blog/ai-auto-shop-receptionist">{() => <AIAutoShopReceptionist />}</Route>
          <Route path="/blog/ai-automated-business-quotes">{() => <AIAutomatedBusinessQuotes />}</Route>
          <Route path="/blog/best-automated-quoting-software-small-business">{() => <BestAutomatedQuotingSoftwareSmallBusiness />}</Route>
          <Route path="/blog/future-of-ai-automotive-repair-shop">{() => <FutureOfAIAutomotiveRepairShop />}</Route>
          <Route path="/blog/ai-receptionist-cost-automotive-repair-shop">{() => <AIReceptionistCostAutomotiveRepairShop />}</Route>
          <Route path="/blog/ai-voice-receptionist-veterinary-clinics">{() => <AIVoiceReceptionistVeterinaryClinics />}</Route>
          <Route path="/blog/ai-voice-receptionist-veterinary-client-service">{() => <AIVoiceReceptionistVeterinaryClientService />}</Route>
          <Route path="/blog/ai-voice-agent-vet-after-hours-emergency-triage">{() => <AIVoiceAgentVetAfterHoursEmergencyTriage />}</Route>
          <Route path="/blog/ai-receptionist-mistakes-confuse-callers">{() => <AIReceptionistMistakesConfuseCallers />}</Route>
          <Route path="/blog/future-of-insurance-sales-voice-ai-lead-capture">{() => <FutureOfInsuranceSalesVoiceAILeadCapture />}</Route>
          <Route path="/blog/ai-phone-answering-car-wash-detailing-guide">{() => <AIPhoneAnsweringCarWashDetailingGuide />}</Route>
          <Route path="/blog/voice-ai-insurance-speed-to-lead-response-time">{() => <VoiceAIInsuranceSpeedToLead />}</Route>
          <Route path="/blog/car-wash-missed-calls-ai-answering">{() => <CarWashMissedCallsAIAnswering />}</Route>
          <Route path="/blog/call-transcription-crm-integration-guide">{() => <CallTranscriptionCRMIntegrationGuide />}</Route>
          <Route path="/blog/voice-ai-car-wash-pos-integration-guide">{() => <VoiceAICarWashPOSIntegrationGuide />}</Route>
          <Route path="/blog/best-ai-answering-service-for-contractors">{() => <BestAIAnsweringServiceForContractors />}</Route>
          <Route path="/au/blog/top-ai-voice-solutions-for-customer-service-australia">{() => <TopAIVoiceSolutionsAustralia />}</Route>
          <Route path="/au/blog/best-ai-receptionist-for-real-estate-agents">{() => <BestAIReceptionistForRealEstateAgents />}</Route>
          <Route path="/au/blog/best-ai-solutions-for-hospitality">{() => <BestAISolutionsForHospitality />}</Route>
          <Route path="/au/blog/ai-receptionist-for-restaurants-australia">{() => <AIReceptionistForRestaurantsAustralia />}</Route>
          <Route path="/blog/startups-ai-receptionist-phone-support">{() => <StartupsAIReceptionistPhoneSupport />}</Route>
          <Route path="/blog/ai-answering-service-auto-repair">{() => <AIAnsweringServiceAutoRepair />}</Route>
          <Route path="/blog/ai-voice-agent-for-property-management">{() => <AIVoiceAgentForPropertyManagement />}</Route>
          <Route path="/blog/ai-medical-receptionist-2026">{() => <AIMedicalReceptionist2026 />}</Route>
          <Route path="/blog/ai-receptionist-for-med-spas">{() => <AIReceptionistForMedSpas />}</Route>
          <Route path="/blog/virtual-assistant-for-insurance-agencies">{() => <VirtualAssistantForInsuranceAgencies />}</Route>
          <Route path="/blog/ai-in-customer-service">{() => <AIInCustomerService />}</Route>
          <Route path="/blog/best-ai-chatbots-for-business-2026">{() => <BestAIChatbotsForBusiness2026 />}</Route>
          <Route path="/au/blog/how-does-an-ai-receptionist-work">{() => <HowDoesAnAIReceptionistWork />}</Route>
          <Route path="/au/blog/best-ai-receptionist-in-australia">{() => <BestAIReceptionistInAustralia />}</Route>
          <Route path="/au/blog/best-ai-answering-service-law-firms-australia">{() => <BestAIAnsweringServiceLawFirmsAustralia />}</Route>
          <Route path="/au/blog/best-virtual-answering-services-small-businesses">{() => <BestVirtualAnsweringServicesSmallBusinesses />}</Route>
           <Route path="/blog/2am-missed-calls-no-answer">{() => <TwoAMMissedCallsNoAnswer />}</Route>
           <Route path="/blog/ai-receptionist-real-estate-business">{() => <AIReceptionistRealEstateBusiness />}</Route>
           <Route path="/blog/how-to-set-up-ai-call-center">{() => <HowToSetUpAICallCenter />}</Route>
           <Route path="/blog/ai-agent-lead-qualification">{() => <AIAgentLeadQualification />}</Route>
           <Route path="/blog/how-much-does-it-cost-to-outsource-customer-service">{() => <HowMuchOutsourceCustomerService />}</Route>
          <Route path="/blog/mistakes-to-avoid-customer-service-outsourcing">{() => <WhatToAvoidCustomerServiceOutsourcing />}</Route>
          <Route path="/blog/legal-answering-service-cost">{() => <LegalAnsweringServiceCost />}</Route>
          <Route path="/blog/callacy-vs-traditional-receptionist-front-office-comparison">{() => <CallacyVsTraditionalReceptionist />}</Route>
          <Route path="/blog/can-ai-send-quotes-invoices-automatically-small-business">{() => <CanAISendQuotesInvoicesAutomatically />}</Route>
          {/* <Route path="/blog/ai-quotes-invoices-automatically-small-business">{() => <AIQuotesInvoicesAutomaticallySmallBusiness />}</Route> */}
          <Route path="/au/blog/why-businesses-switching-ai-receptionists-2026">{() => <WhyBusinessesSwitchingAIReceptionists2026 />}</Route>
          <Route path="/blog/ai-receptionist-vs-chatbot-differences">{() => <AIReceptionistVsChatbotDifferences />}</Route>
          <Route path="/blog/automated-answering-service-for-small-business">{() => <AutomatedAnsweringServiceForSmallBusiness />}</Route>
          <Route path="/blog/lawyer-virtual-receptionist-tro-triage-conflict-checks">{() => <LawyerVirtualReceptionistTroTriageConflictChecks />}</Route>
          <Route path="/blog/signs-your-business-needs-ai-receptionist">{() => <SignsYourBusinessNeedsAIReceptionist />}</Route>
          <Route path="/blog/best-virtual-receptionists-dental-offices">{() => <BestVirtualReceptionistsDentalOffices />}</Route>
          <Route path="/blog/best-ai-receptionist-dental-clinics">{() => <BestAIReceptionistDentalClinics />}</Route>
          <Route path="/blog/ai-receptionist-plumbing-businesses-san-francisco">{() => <USAIReceptionistPlumbingBusinessesSanFrancisco />}</Route>
          <Route path="/blog/how-to-choose-best-ai-voice-agent-business">{() => <USHowToChooseBestAIVoiceAgentBusiness />}</Route>
          <Route path="/blog/phone-answering-mistakes-small-businesses">{() => <PhoneAnsweringMistakes />}</Route>
          <Route path="/blog/hvac-ai-scheduling-systems-2026">{() => <HVACAISchedulingSystems />}</Route>
          <Route path="/blog/ai-voice-receptionist-for-hvac-in-2026">{() => <AIVoiceReceptionistForHvacIn2026 />}</Route>
          <Route path="/blog/ai-voice-receptionist-hvac-shops">{() => <AIVoiceReceptionistHvacShops />}</Route>
            <Route path="/blog/callacy-vs-smith-ai">{() => <CallacyvsSmithai />}</Route>
            <Route path="/blog/how-callacy-handles-hundreds-inbound-calls">{() => <HowCallacyHandlesHundredsInboundCalls />}</Route>
            <Route path="/blog/top-ai-powered-crm-small-businesses-2026">{() => <TopAIPoweredCRMSmallBusinesses2026 />}</Route>
            <Route path="/blog/callacy-vs-avoca">{() => <CallacyvsAvoca />}</Route>
            <Route path="/blog/callacy-vs-goodcall-ai-receptionist">{() => <CallacyVsGoodcall />}</Route>
            <Route path="/comparison/smithai-vs-goodcall">{() => <CallacyVsGoodcallComparison />}</Route>
            <Route path="/blog/ai-voice-agent-vs-traditional-ivr-small-business">{() => <AIVoiceAgentVsIVR />}</Route>
 <Route path="/au/blog/ai-receptionist-medical-clinics-australia">{() => <AUaireceptionistmedicalclinicsaustralia  />}</Route>
 <Route path="/au/blog/callacy-vs-vozi">{() => <Callacyvsvozi  />}</Route>
 <Route path="/au/blog/costly-mistakes-ai-call-handling-small-business-australia">{() => <CostlyMistakesAICallHandlingAU />}</Route>
 <Route path="/au/blog/best-ai-virtual-receptionist-hvac-australia">{() => <BestAIVirtualReceptionistHvacAU />}</Route>
 <Route path="/au/blog/callacy-vs-nexwin-ai-receptionist-australia">{() => <CallacyVsNexwin />}</Route>
 <Route path="/au/blog/ai-outbound-calling-home-service-businesses-australia">{() => <AIOutboundCallingHomeServiceAU />}</Route>
 <Route path="/au/blog/ai-voice-agents-small-business-never-miss-call-examples">{() => <AIVoiceAgentsSmallBusinessExamplesAU />}</Route>
 <Route path="/au/blog/best-ai-receptionists-australia">{() => <BestAIReceptionistsAustralia />}</Route>
 <Route path="/au/blog/how-callacy-automates-front-desk-tradies-australia">{() => <HowCallacyAutomatesFrontDeskTradiesAU />}</Route>
 <Route path="/au/blog/best-ai-answer-calls-book-jobs-air-conditioning-australia">{() => <BestAIAirConditioningAU />}</Route>

          {/* Fallback 404 handler */}
          {/* Regional blog lists that have no hand-written catalogue. */}
          <Route path="/ca/blog">{() => <Blog region="ca" />}</Route>
          <Route path="/nz/blog">{() => <Blog region="nz" />}</Route>
          <Route path="/uk/blog">{() => <Blog region="uk" />}</Route>

          {/* SEO Automation API articles, one route per region. Kept last so hand-written blog pages match first. */}
          {BLOG_REGIONS.map((region) => (
            <Route key={region} path={`${blogPath(region)}/:slug`}>
              {(params) => <ApiBlogPost region={region} slug={params.slug} />}
            </Route>
          ))}
          <Route>{() => <NotFound />}</Route>
        </Switch>
      </Suspense>
      </ErrorBoundary>

      <Suspense fallback={null}><PromoPopupController /></Suspense>
      <Suspense fallback={null}><CookieConsentBanner /></Suspense>
      <Suspense fallback={null}><ChatWidget /></Suspense>
      <DeferredToaster />
    </>
  );
}
