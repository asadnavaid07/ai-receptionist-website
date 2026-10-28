/**
 * Cloudflare Pages Function — middleware.
 *
 * 1. Geo redirect: / → localised landing page (GB→/uk, AU→/au, NZ→/nz, CA→/ca)
 * 2. Pricing: enforce ?country=<geo-code> for non-US visitors
 * 3. Meta injection: rewrite <title>, description, og:*, twitter:*, canonical
 *    in the HTML response for every known route so "view page source" shows
 *    the correct per-page meta tags (not the default index.html ones).
 */

interface Env {}

// ─── Geo config ───────────────────────────────────────────────────────────────

const GEO_MAP: Record<string, string> = {
  GB: '/uk',
  AU: '/au',
  NZ: '/nz',
  CA: '/ca',
};

const PRICING_COUNTRY: Record<string, string> = {
  GB: 'uk',
  AU: 'au',
  NZ: 'nz',
  CA: 'ca',
};

// ─── Per-route meta map ───────────────────────────────────────────────────────

interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: "AI Receptionist for Businesses | Human-Like Voice AI | Callacy",
    description: "Callacy AI receptionist handles business calls with human-like voice AI, helping teams automate conversations, capture opportunities, and stay available 24/7.",
    canonical: "https://callacy.com"
  },
  "/au": {
    title: "AI Receptionist for Australian Businesses | Callacy AI",
    description: "Callacy AI receptionist answers every business call in Australia 24/7 with human-like voice AI. Book appointments, qualify leads, and automate your front desk.",
    canonical: "https://callacy.com/au"
  },
  "/uk": {
    title: "AI Receptionist for UK Businesses | Callacy AI",
    description: "Callacy AI receptionist answers every business call in the UK 24/7 with human-like voice AI. Book appointments, qualify leads, and automate your front desk.",
    canonical: "https://callacy.com/uk"
  },
  "/ca": {
    title: "AI Receptionist for Canadian Businesses | Callacy AI",
    description: "Callacy AI receptionist answers every business call in Canada 24/7 with human-like voice AI. Book appointments, qualify leads, and automate your front desk.",
    canonical: "https://callacy.com/ca"
  },
  "/nz": {
    title: "AI Receptionist for New Zealand Businesses | Callacy AI",
    description: "Callacy AI receptionist answers every business call in New Zealand 24/7 with human-like voice AI. Book appointments, qualify leads, and automate your front desk.",
    canonical: "https://callacy.com/nz"
  },
  "/pricing": {
    title: "Pricing | Callacy AI",
    description: "Simple, transparent pricing for Callacy AI receptionist. Start free for 1 month. Scale as your business grows.",
    canonical: "https://callacy.com/pricing"
  },
  "/about": {
    title: "About Callacy | AI Phone Agents for Business",
    description: "Learn about Callacy — the AI receptionist platform built for modern businesses. Our mission is to ensure no business ever misses a call again.",
    canonical: "https://callacy.com/about"
  },
  "/contact": {
    title: "Contact Callacy | Get in Touch",
    description: "Contact the Callacy team. We're here to help you set up your AI receptionist and answer any questions about our platform.",
    canonical: "https://callacy.com/contact"
  },
  "/blog": {
    title: "Blog | AI Receptionist & Voice AI Insights | Callacy",
    description: "Read the latest articles on AI receptionists, voice AI, call automation, and how businesses are transforming their phone operations with Callacy.",
    canonical: "https://callacy.com/blog"
  },
  "/uk/blog": {
    title: "Blog | AI Phone Agent Insights for UK Businesses | Callacy",
    description: "Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides. Learn how to transform your business communication with AI phone agents.",
    canonical: "https://callacy.com/uk/blog"
  },
  "/ca/blog": {
    title: "Blog | AI Phone Agent Insights for Canadian Businesses | Callacy",
    description: "Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides. Learn how to transform your business communication with AI phone agents.",
    canonical: "https://callacy.com/ca/blog"
  },
  "/nz/blog": {
    title: "Blog | AI Phone Agent Insights for New Zealand Businesses | Callacy",
    description: "Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides. Learn how to transform your business communication with AI phone agents.",
    canonical: "https://callacy.com/nz/blog"
  },
  "/industries": {
    title: "AI Voice Solutions for Every Industry | Callacy AI",
    description: "Automate inbound calls, outbound outreach, lead qualification, and customer support with intelligent AI voice agents. Built for modern business communication.",
    canonical: "https://callacy.com/industries"
  },
  "/missed-call-automation": {
    title: "Missed Call Automation with AI | Callacy AI",
    description: "Never miss another call. Callacy AI automatically answers missed calls with an AI voice agent and lets humans take over anytime.",
    canonical: "https://callacy.com/missed-call-automation"
  },
  "/voice-workflow-automation": {
    title: "Voice Workflow Automation Platform | Callacy AI",
    description: "Automate phone calls with AI that understands intent and triggers workflows. Callacy AI turns conversations into actions — bookings, quotes, escalations — not just responses.",
    canonical: "https://callacy.com/voice-workflow-automation"
  },
  "/white-label-ai-calling": {
    title: "White Label AI Calling Platform for Agencies | Callacy AI",
    description: "Launch your own white-label AI calling platform. Resell AI phone agents under your brand with full billing, client management, and branding control.",
    canonical: "https://callacy.com/white-label-ai-calling"
  },
  "/solutions/ai-appointment-booking": { title: "AI Appointment Booking for Businesses | Callacy", description: "AI appointment booking that answers every call instantly, qualifies every caller, and confirms every slot automatically — 24/7, with no setup fee.", canonical: "https://callacy.com/solutions/ai-appointment-booking" },
  "/solutions/ai-call-center": { title: "AI Call Center Software | Build a Smarter Call Center | Callacy", description: "Build a smarter AI call center that works around the clock. Callacy answers every inbound call on the first ring, qualifies leads, and books appointments automatically.", canonical: "https://callacy.com/solutions/ai-call-center" },
  "/solutions/ai-customer-support": { title: "AI Customer Support for Businesses | Callacy", description: "Stop losing customers to slow support. Callacy's AI customer support assistant answers on the first ring, qualifies callers, and books appointments 24 hours a day.", canonical: "https://callacy.com/solutions/ai-customer-support" },
  "/solutions/ai-lead-qualification": { title: "AI Lead Qualification for Businesses | Callacy", description: "AI lead qualification that answers every inbound call, scores prospects in real time, books appointments automatically, and syncs clean data to your CRM around the clock.", canonical: "https://callacy.com/solutions/ai-lead-qualification" },
  "/solutions/ai-outbound-calling": { title: "AI Outbound Calling for Businesses | Callacy", description: "AI outbound calling that contacts every prospect, qualifies every lead, and books every appointment automatically — 24/7, at a fraction of the cost of a human team.", canonical: "https://callacy.com/solutions/ai-outbound-calling" },
  "/industries/realstate": { title: "AI Phone Agents for Real Estate | Callacy AI", description: "Every missed call is a missed listing, property viewing, or commission. Callacy AI receptionist handles buyer inquiries, rental questions, and seller calls 24/7.", canonical: "https://callacy.com/industries/realstate" },
  "/industries/real-estate": { title: "AI Receptionist for Real Estate | Callacy AI", description: "Callacy keeps your real estate business responsive around the clock, handling buyer inquiries, rental questions, and seller calls so your team stays focused on closing deals.", canonical: "https://callacy.com/industries/real-estate" },
  "/industries/healthcare": { title: "AI Receptionist for Healthcare | Callacy AI", description: "Callacy AI is built specifically for healthcare practices — handles calls, books appointments, and keeps your front desk focused on what matters most. HIPAA compliant.", canonical: "https://callacy.com/industries/healthcare" },
  "/industries/automotive": { title: "AI Receptionist for Auto Repair Shops | Callacy", description: "Your technicians are on the floor. Callacy's AI receptionist answers every call, books every appointment, and handles your front desk 24/7 so no job ever gets missed.", canonical: "https://callacy.com/industries/automotive" },
  "/industries/law-firms": { title: "AI Receptionist for Law Firms | Callacy AI", description: "When a potential client calls your firm after hours and no one answers, they call the next firm on Google. Callacy picks up every call, handles intake, and books consultations.", canonical: "https://callacy.com/industries/law-firms" },
  "/industries/plumbing": { title: "AI Receptionist for Plumbing | Callacy AI", description: "While you're under a sink or up on a roof, your AI voice receptionist for plumbers picks up every call, books jobs, and handles the routine stuff all on its own.", canonical: "https://callacy.com/industries/plumbing" },
  "/industries/hvac": { title: "AI Receptionist for HVAC Companies | Callacy AI", description: "Our AI answering service for HVAC companies answers every call 24/7 so you never lose a lead to voicemail again.", canonical: "https://callacy.com/industries/hvac" },
  "/industries/restaurants": { title: "AI Phone Answering for Restaurants | Callacy", description: "Running a busy restaurant means your staff cannot always pick up the phone. Callacy handles every call, taking orders, booking tables, and answering questions 24/7.", canonical: "https://callacy.com/industries/restaurants" },
  "/industries/locksmith": { title: "AI Receptionist for Locksmiths | Callacy", description: "Locksmith customers call once and move on. Callacy answers every call on the first ring, dispatches jobs, and captures details 24/7 so you never lose a job again.", canonical: "https://callacy.com/industries/locksmith" },
  "/industries/electrician": { title: "AI Receptionist for Electricians | Callacy", description: "Callacy's AI receptionist answers every call, books every job, and handles your front desk 24/7 — so you never lose a customer while you're on the job site.", canonical: "https://callacy.com/industries/electrician" },
  "/industries/education": { title: "24/7 AI Receptionist for Schools & Colleges | Callacy", description: "Schools using Callacy cut costs by 60% while answering every student call 24/7. AI phone answering for schools handling admissions, scheduling, and routing.", canonical: "https://callacy.com/industries/education" },
  "/industries/salon": { title: "AI Receptionist for Salons | Callacy", description: "Never miss a booking again. Callacy's AI receptionist answers every call, books appointments, and handles your salon's front desk 24/7.", canonical: "https://callacy.com/industries/salon" },
  "/au/industries/realstate": { title: "AI Phone Agents for Real Estate | Callacy AI", description: "Every missed call is a missed listing, property viewing, or commission. Callacy AI receptionist handles buyer inquiries, rental questions, and seller calls 24/7.", canonical: "https://callacy.com/au/industries/realstate" },
  "/au/industries/healthcare": { title: "AI Phone Agents for Healthcare | Callacy AI", description: "Transform your healthcare practice with AI phone agents. Handle appointments, reduce wait times, and ensure 24/7 patient care with HIPAA-compliant AI calling.", canonical: "https://callacy.com/au/industries/healthcare" },
  "/au/industries/automotive": { title: "AI Receptionist for Automotive | Callacy AI", description: "AI receptionist for auto repair shops that handles every customer call 24/7, books service appointments, and routes urgent breakdown calls.", canonical: "https://callacy.com/au/industries/automotive" },
  "/au/industries/law-firm": { title: "AI Phone Agents for Law Firms | Callacy AI", description: "Never miss a client call or consultation booking again. Callacy AI receptionist answers every call 24/7, qualifies leads, and books consultations.", canonical: "https://callacy.com/au/industries/law-firm" },
  "/au/industries/financial-services": { title: "AI Phone Agents for Financial Services | Callacy AI", description: "AI receptionist for the financial industry that answers every inbound call 24/7, qualifies leads, books consultations, and routes urgent callers to the right advisor.", canonical: "https://callacy.com/au/industries/financial-services" },
  "/au/industries/government": { title: "AI Receptionist for Government | Callacy AI", description: "AI receptionist for government offices that answers every community call 24/7, books appointments, handles routine enquiries, and escalates urgent matters instantly.", canonical: "https://callacy.com/au/industries/government" },
  "/au/industries/hospital-travel": { title: "AI Phone Agents for Hospital & Travel | Callacy AI", description: "AI receptionist for hospital and travel businesses that answers every inbound call 24/7, books appointments, and handles urgent escalations.", canonical: "https://callacy.com/au/industries/hospital-travel" },
  "/au/industries/hr-recruitment": { title: "AI Receptionist for HR Recruitment Agencies | Callacy AI", description: "AI receptionist for HR recruitment agencies that handles every candidate and client call 24/7, captures screening details, and books interviews.", canonical: "https://callacy.com/au/industries/hr-recruitment" },
  "/au/industries/security": { title: "AI Receptionist for Security Companies | Callacy AI", description: "A dedicated phone answering service for security businesses that handles every call around the clock. From site queries to dispatch coordination.", canonical: "https://callacy.com/au/industries/security" },
  "/au/industries/tradies": { title: "AI Phone Agents for Tradies | Callacy AI", description: "AI receptionist for trades businesses that answers every call 24/7, books jobs, handles routine questions, and escalates urgent requests instantly.", canonical: "https://callacy.com/au/industries/tradies" },
  "/au/industries/e-commerce": { title: "AI Phone Agents for Ecommerce & Retail | Callacy AI", description: "AI receptionist for ecommerce and retail that answers every inbound call 24/7, qualifies leads, handles order enquiries, and routes urgent callers to the right team member.", canonical: "https://callacy.com/au/industries/e-commerce" },
  "/au/solutions/ai-appointment-booking": { title: "AI Appointment Booking | Callacy AI", description: "Callacy AI appointment booking system answers on the first ring, qualifies each caller, and schedules appointments around the clock without a receptionist on the payroll.", canonical: "https://callacy.com/au/solutions/ai-appointment-booking" },
  "/au/solutions/ai-call-center": { title: "AI Call Center | Callacy AI", description: "Callacy gives you an AI call center that talks to callers like a real person, qualifies them on the spot, and books appointments straight into your calendar.", canonical: "https://callacy.com/au/solutions/ai-call-center" },
  "/au/solutions/ai-communication-platform": { title: "AI Communication Platform | Callacy", description: "Calls, chats, SMS, email, and follow-ups under one roof, powered by AI that understands your business and responds in real time.", canonical: "https://callacy.com/au/solutions/ai-communication-platform" },
  "/au/solutions/ai-crm-platform": { title: "AI CRM Platform | Callacy AI", description: "Your phone line should be working harder than your sales team. With Callacy, every inbound call is answered, every caller is understood, and every qualified lead is in your pipeline.", canonical: "https://callacy.com/au/solutions/ai-crm-platform" },
  "/au/solutions/ai-custom-agents": { title: "AI Custom Agents | Callacy AI", description: "Build custom AI agents that learn your workflows, talk in your voice, and handle real work across calls, chats, and inboxes.", canonical: "https://callacy.com/au/solutions/ai-custom-agents" },
  "/au/solutions/ai-customer-support": { title: "AI Customer Support | Callacy AI", description: "Your business never sleeps when AI customer support is on the job. Instant answers, qualified leads, and booked appointments without adding a single staff member.", canonical: "https://callacy.com/au/solutions/ai-customer-support" },
  "/au/solutions/ai-lead-qualification": { title: "AI Lead Qualification | Callacy AI", description: "Callacy qualifies every inbound caller against your criteria, captures the details that matter, and moves serious prospects forward before they dial someone else.", canonical: "https://callacy.com/au/solutions/ai-lead-qualification" },
  "/au/solutions/ai-outbound-calling": { title: "AI Outbound Calling | Callacy AI", description: "Callacy deploys intelligent AI outbound calling agents that reach more leads, run consistent conversations, and book appointments around the clock.", canonical: "https://callacy.com/au/solutions/ai-outbound-calling" },
  "/au/solutions/ai-phone-answering": { title: "AI Phone Answering | Callacy AI", description: "Transform your inbound calls into a 24/7 revenue engine. Our AI answers instantly, qualifies every lead, and books appointments.", canonical: "https://callacy.com/au/solutions/ai-phone-answering" },
  "/au/solutions/ai-workflow-automation": { title: "AI Workflow Automation | Callacy AI", description: "AI Workflow Automation answers every call instantly, talks to your customers, and books appointments for you. Trusted by businesses across Australia.", canonical: "https://callacy.com/au/solutions/ai-workflow-automation" },
  // Blog — AU
  "/au/blog/best-ai-solutions-for-hospitality": { title: "Best AI Solutions Transforming Hospitality", description: "Explore the top AI technologies redefining hospitality in 2026 with smarter guest communication, automated operations, faster bookings, and personalised customer experiences.", canonical: "https://callacy.com/au/blog/best-ai-solutions-for-hospitality" },
  "/au/blog/top-ai-receptionist-software-for-hr-departments": { title: "Top AI Receptionist Software for HR Departments", description: "Discover the top AI receptionist software for HR departments and learn how AI is improving recruitment, employee communication, and HR efficiency.", canonical: "https://callacy.com/au/blog/top-ai-receptionist-software-for-hr-departments" },
  "/au/blog/agentic-ai-handling-calls-without-human-help": { title: "Agentic AI Is Here and It Is Handling Calls Without Human Help", description: "Discover how agentic AI is revolutionizing call handling in 2026. Learn about autonomous AI phone agents that can reason through complex problems and execute multi-step workflows without human intervention.", canonical: "https://callacy.com/au/blog/agentic-ai-handling-calls-without-human-help" },
  "/au/blog/ai-agents-in-modern-customer-support": { title: "The Role of AI Agents in Modern Customer Support", description: "Discover how AI agents are reshaping modern customer support, from voice automation to 24/7 service.", canonical: "https://callacy.com/au/blog/ai-agents-in-modern-customer-support" },
  "/au/blog/ai-call-automation-in-australia": { title: "AI Call Automation in Australia", description: "Find out how AI call automation is reshaping customer communication for businesses across Australia in 2026.", canonical: "https://callacy.com/au/blog/ai-call-automation-in-australia" },
  "/au/blog/ai-phone-agents-ultimate-guide-scaling-business-calls": { title: "AI Phone Agents: The Ultimate Guide to Scaling Business Calls", description: "Discover how AI phone agents help businesses scale communication without sacrificing the human touch.", canonical: "https://callacy.com/au/blog/ai-phone-agents-ultimate-guide-scaling-business-calls" },
  "/au/blog/ai-receptionist-for-restaurants-australia": { title: "AI Receptionist for Restaurants in Australia", description: "Discover how an AI receptionist helps Australian restaurants handle bookings, takeaway calls and FAQs around the clock.", canonical: "https://callacy.com/au/blog/ai-receptionist-for-restaurants-australia" },
  "/au/blog/ai-receptionist-medical-practice-sydney": { title: "AI Receptionist for Medical Practice in Sydney", description: "Sydney clinics are rebuilding the front desk with AI-powered reception. See how it handles calls, bookings and after-hours patient access.", canonical: "https://callacy.com/au/blog/ai-receptionist-medical-practice-sydney" },
  "/au/blog/ai-receptionists-vs-human-employees-business-growth": { title: "AI Receptionists vs Human Employees: Which Is More Effective for Business Growth?", description: "Compare AI receptionists and human employees for business growth. Learn about availability, cost efficiency, and customer experience.", canonical: "https://callacy.com/au/blog/ai-receptionists-vs-human-employees-business-growth" },
  "/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared": { title: "Answering Service Cost vs AI Phone Agents in 2026", description: "Compare answering service costs vs AI phone agents in 2026. See pricing, scalability, and which option gives agencies better ROI.", canonical: "https://callacy.com/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared" },
  "/au/blog/appointment-scheduling-ai": { title: "AI Appointment Scheduling | Callacy", description: "See how Callacy's AI Appointment Scheduling automates booking and calendar management. Callers can schedule, reschedule, or cancel appointments just by talking to our AI.", canonical: "https://callacy.com/au/blog/appointment-scheduling-ai" },
  "/au/blog/best-ai-answering-service-law-firms-australia": { title: "Best AI Answering Service for Law Firms in Australia", description: "Find the best AI answering service for law firms in Australia. See key features, costs, compliance and how AI handles legal intake and client calls 24/7.", canonical: "https://callacy.com/au/blog/best-ai-answering-service-law-firms-australia" },
  "/au/blog/best-ai-for-business-integration-australia": { title: "Best AI for Business Integration in Australia", description: "Learn how Australian businesses are using AI integration tools to improve operations, automate tasks, and boost business efficiency in 2026.", canonical: "https://callacy.com/au/blog/best-ai-for-business-integration-australia" },
  "/au/blog/best-ai-phone-agent-services-for-small-businesses": { title: "Best AI Phone Agent Services for Small Businesses", description: "Compare the best AI phone agent services for small businesses in 2026. Find affordable, scalable platforms with CRM integration and 24/7 call automation.", canonical: "https://callacy.com/au/blog/best-ai-phone-agent-services-for-small-businesses" },
  "/au/blog/best-ai-phone-answering-service": { title: "Best AI Phone Answering Service in 2026", description: "Looking for the best AI phone answering service? Compare the top 9 tools with real pricing, features, and pros and cons to pick the right one for your business.", canonical: "https://callacy.com/au/blog/best-ai-phone-answering-service" },
  "/au/blog/best-ai-receptionist-for-real-estate-agents": { title: "Best AI Receptionist for Real Estate Agents", description: "Never miss a property lead again. The best AI receptionist for real estate agents qualifies callers, books inspections and integrates with your CRM.", canonical: "https://callacy.com/au/blog/best-ai-receptionist-for-real-estate-agents" },
  "/au/blog/best-ai-receptionist-for-small-business": { title: "Best AI Receptionist for Small Business", description: "Looking for the best AI receptionist for a small business? Explore top AI receptionist solutions, pricing, features, and benefits.", canonical: "https://callacy.com/au/blog/best-ai-receptionist-for-small-business" },
  "/au/blog/ai-receptionist-small-business": { title: "AI Receptionist for Small AU Business: 2026 Buyer's Guide", description: "Never miss another job call. Compare AI receptionist costs, features and top picks for Australian small businesses in this 2026 buyer's guide.", canonical: "https://callacy.com/au/blog/ai-receptionist-small-business" },
  "/au/blog/best-ai-receptionist-in-australia": { title: "Best AI Receptionist in Australia: 2026 Pricing Guide", description: "Compare the best AI receptionist plans in Australia, from A$129/month. See real pricing, ROI, industry use cases, and what to check before you sign up.", canonical: "https://callacy.com/au/blog/best-ai-receptionist-in-australia" },
  "/au/blog/best-ai-receptionist-services-in-melbourne": { title: "Best AI Receptionist Services in Melbourne", description: "Discover the best AI receptionist services in Melbourne. Compare pricing, features, and top providers to find the right AI answering solution.", canonical: "https://callacy.com/au/blog/best-ai-receptionist-services-in-melbourne" },
  "/au/blog/best-virtual-answering-services-small-businesses": { title: "Best Virtual Answering Services for Small Businesses", description: "Looking for the best virtual answering services for small businesses? Compare top providers, AI vs human options, pricing and key features for 2026.", canonical: "https://callacy.com/au/blog/best-virtual-answering-services-small-businesses" },
  "/au/blog/how-ai-phone-agents-handle-multiple-calls": { title: "How AI Phone Agents Handle Multiple Calls at the Same Time | Callacy", description: "Discover how AI phone agents can handle thousands of simultaneous calls using cloud infrastructure, instance-based architecture, and auto-scaling systems.", canonical: "https://callacy.com/au/blog/how-ai-phone-agents-handle-multiple-calls" },
  "/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers": { title: "How AI Receptionists Can Help Hospitals and Urgent Care Centers", description: "See how hospitals and urgent care centers use AI receptionists to reduce call overload, improve scheduling, and deliver faster patient support.", canonical: "https://callacy.com/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers" },
  "/au/blog/how-ai-receptionists-work-australia": { title: "How AI Receptionists Work in Australia", description: "Learn how AI receptionists work in Australia. Discover the technology, real workflows, top platforms, and what every Australian business needs to know in 2026.", canonical: "https://callacy.com/au/blog/how-ai-receptionists-work-australia" },
  "/au/blog/how-does-an-ai-receptionist-work": { title: "How Does an AI Receptionist Work", description: "See exactly how an AI receptionist works, from answering calls to booking appointments and supporting Australian businesses 24/7, explained step by step.", canonical: "https://callacy.com/au/blog/how-does-an-ai-receptionist-work" },
  "/au/blog/how-to-build-ai-receptionists": { title: "How to Build AI Receptionists", description: "Learn how to build AI receptionists step by step. Discover tools, features, costs, and best practices to launch a smart AI answering service for your business.", canonical: "https://callacy.com/au/blog/how-to-build-ai-receptionists" },
  "/au/blog/how-to-learn-ai-workflow-automation": { title: "How to Learn AI Workflow Automation | Complete Beginner's Guide 2026", description: "Learn AI workflow automation from scratch in 2026. Discover the best tools, step-by-step roadmap, practical projects, and career opportunities.", canonical: "https://callacy.com/au/blog/how-to-learn-ai-workflow-automation" },
  "/au/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook": { title: "How to Sell AI Voice Agents to Local Businesses in 2026", description: "Learn how to sell AI voice agents to local businesses in 2026. A practical playbook covering pricing, pitching, demos, objections, and white label voice AI strategies.", canonical: "https://callacy.com/au/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook" },
  "/au/blog/how-voice-ai-powers-smarter-call-management-for-receptionists": { title: "How Voice AI Improves Call Management for Receptionists", description: "Discover how Voice AI improves call management for receptionists using AI Receptionists, voice automation, and AI phone agents to handle calls efficiently.", canonical: "https://callacy.com/au/blog/how-voice-ai-powers-smarter-call-management-for-receptionists" },
  "/au/blog/human-takeover": { title: "Human Takeover for AI Calls | Callacy", description: "Learn about Callacy's Human Takeover feature, allowing live agents to monitor and jump into ongoing AI-handled calls instantly.", canonical: "https://callacy.com/au/blog/human-takeover" },
  "/au/blog/live-human-call-jump-in": { title: "Live Human Call Jump-In | Callacy", description: "Keep the human touch in every AI call with Callacy's Live Human Call Jump-In feature. Seamlessly transfer customers from AI to live agents in real time.", canonical: "https://callacy.com/au/blog/live-human-call-jump-in" },
  "/au/blog/smart-voicemail-fallback": { title: "Smart Voicemail Fallback - Never Miss a Call | Callacy", description: "Turn missed calls into opportunities with Callacy's Smart Voicemail Fallback. When your team can't answer, our AI voice agent instantly steps in.", canonical: "https://callacy.com/au/blog/smart-voicemail-fallback" },
  "/au/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026": { title: "The Ultimate White Label Voice AI Checklist for 2026", description: "Discover 25 must-have features in a white label voice AI solution for 2026. A complete checklist for agencies to choose scalable, smart, and profitable AI tools.", canonical: "https://callacy.com/au/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026" },
  "/au/blog/top-ai-receptionist-sydney": { title: "Top AI Receptionist in Sydney", description: "Compare the top AI receptionists in Sydney for 2026. Discover the best AI voice agents, features, pricing, and solutions for Australian businesses.", canonical: "https://callacy.com/au/blog/top-ai-receptionist-sydney" },
  "/au/blog/top-ai-voice-solutions-for-customer-service-australia": { title: "Top AI Voice Solutions for Customer Service in Australia", description: "Answer every call instantly, 24/7. The top AI voice solutions for customer service in Australia compared — features, pricing and Privacy Act compliance.", canonical: "https://callacy.com/au/blog/top-ai-voice-solutions-for-customer-service-australia" },
  "/blog/ai-outbound-calling-software-agent-software": { title: "Best AI Outbound Calling Software for Business", description: "Compare the best AI outbound calling agents of 2026. Automate sales calls, scheduling, and CRM sync to scale your outreach.", canonical: "https://callacy.com/blog/ai-outbound-calling-software-agent-software" },
  "/au/blog/top-rated-ai-outbound-calling-software-for-business": { title: "Top-Rated AI Outbound Calling Software for Business (2026 Guide)", description: "Find the best AI outbound calling tools for automating sales conversations and boosting productivity.", canonical: "https://callacy.com/au/blog/top-rated-ai-outbound-calling-software-for-business" },
  "/au/blog/traditional-systems-vs-callacy-ai-solutions": { title: "Traditional Systems vs Callacy AI Solutions", description: "Compare Traditional Systems vs Callacy AI Solutions to see how AI receptionist and AI answering services improve support, scalability, lead capture, and efficiency.", canonical: "https://callacy.com/au/blog/traditional-systems-vs-callacy-ai-solutions" },
  "/au/blog/types-of-ai-agents-and-how-to-choose": { title: "What Types of AI Agents Exist and How to Choose the Right One", description: "Learn what types of AI agents exist including AI phone agents, AI voice agents, AI receptionist software, and AI call automation platforms.", canonical: "https://callacy.com/au/blog/types-of-ai-agents-and-how-to-choose" },
  "/au/blog/what-is-an-ai-voice-agent": { title: "What Is an AI Voice Agent?", description: "An AI voice agent answers calls, understands speech, and books appointments 24/7. Discover how it works, costs, and the best platforms in 2026.", canonical: "https://callacy.com/au/blog/what-is-an-ai-voice-agent" },
  "/au/blog/what-is-the-best-ai-answering-service": { title: "What Is the Best AI Answering Service?", description: "Looking for the best AI answering service? Compare top platforms, features, pricing, and free options to find the right fit for your business in 2026.", canonical: "https://callacy.com/au/blog/what-is-the-best-ai-answering-service" },
  "/au/blog/why-businesses-switching-ai-receptionists-2026": { title: "Why Businesses Are Switching to AI Receptionists 2026", description: "Never miss a call again. Why Australian businesses are switching to AI receptionists in 2026 — industries leading the shift, costs and signs you're ready now.", canonical: "https://callacy.com/au/blog/why-businesses-switching-ai-receptionists-2026" },
  "/au/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies": { title: "$50K vs $97: Real AI Voice Agent Math for Agencies", description: "Compare $50K custom AI voice agents vs $97 white label solutions. Discover real costs, ROI, and which model helps agencies scale faster and profit.", canonical: "https://callacy.com/au/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies" },
  "/au/blog/ai-call-monitoring-quality-call-automation-platforms": { title: "How AI Call Monitoring Ensures Quality in Call Automation Platforms", description: "Discover how AI call monitoring drives quality, compliance, and customer trust in modern call automation platforms.", canonical: "https://callacy.com/au/blog/ai-call-monitoring-quality-call-automation-platforms" },
  "/au/blog/callacy-ai-intelligent-phone-workflows": { title: "Callacy-AI: Managing Intelligent Phone Workflows", description: "Explore how Callacy-AI call systems manage smart phone workflows, handle conversations 24/7, qualify leads instantly, and cut repetitive front-desk work.", canonical: "https://callacy.com/au/blog/callacy-ai-intelligent-phone-workflows" },
  "/au/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai": { title: "How Healthcare, Legal and Real Estate Businesses Automate Appointments With Callacy AI", description: "Discover how healthcare clinics, law firms, and real estate agencies automate appointments using Callacy AI.", canonical: "https://callacy.com/au/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai" },
  // Blog — US / global
  "/blog/2am-missed-calls-no-answer": { title: "2 AM Missed Calls: What Happens When No One Answers?", description: "Find out what really happens when a 2 AM call goes unanswered, why it matters for businesses, and how missed calls affect leads, trust, and revenue.", canonical: "https://callacy.com/blog/2am-missed-calls-no-answer" },
  "/blog/5-disadvantages-of-ai": { title: "What Are the 5 Disadvantages of AI?", description: "Discover the 5 biggest disadvantages of AI, from job loss and privacy risks to bias and high costs. Learn how to use AI responsibly in 2026.", canonical: "https://callacy.com/blog/5-disadvantages-of-ai" },
  "/blog/best-virtual-receptionists-dental-offices": { title: "Best Virtual Receptionist Services for Dental Offices (2026)", description: "Discover the top virtual receptionist services for dental practices. Learn how 24/7 emergency call handling boosts booking rates and fills your schedule.", canonical: "https://callacy.com/blog/best-virtual-receptionists-dental-offices" },
  "/blog/ai-receptionist-plumbing-businesses-san-francisco": { title: "AI Receptionist for Plumbing Businesses in San Francisco", description: "Find the best AI receptionist for plumbing businesses in San Francisco. Capture more emergency calls, book jobs 24/7, integrate with ServiceTitan, and grow your Bay Area plumbing company.", canonical: "https://callacy.com/blog/ai-receptionist-plumbing-businesses-san-francisco" },
  "/blog/best-ai-agent-for-customer-service": { title: "Best AI Agent for Customer Service: 2026 Guide for U.S.", description: "The best AI agent for customer service depends on your stack and volume. Compare Agentforce, Fin, Sierra and Decagon by resolution rate, pricing and fit for 2026.", canonical: "https://callacy.com/blog/best-ai-agent-for-customer-service" },
  "/blog/best-ai-appointment-booking-healthcare": { title: "Best AI Appointment Booking for Healthcare", description: "Compare the best AI appointment booking for healthcare in 2026. Top HIPAA-compliant platforms, EHR integrations, real pricing, and the no-show ROI math.", canonical: "https://callacy.com/blog/best-ai-appointment-booking-healthcare" },
  "/blog/best-ai-phone-answering-service": { title: "Best AI Phone Answering Service", description: "Compare the best AI phone answering services for US businesses in 2026. Explore top providers, pricing, automation features, and HIPAA-ready tools.", canonical: "https://callacy.com/blog/best-ai-phone-answering-service" },
  "/blog/best-ai-phone-call-agent-with-background-noise": { title: "Best AI Phone Call Agent With Background Noise", description: "Discover the best AI phone call agent with background noise cancellation. Compare Retell AI, Vapi, PolyAI, Krisp, and more for crystal-clear business calls.", canonical: "https://callacy.com/blog/best-ai-phone-call-agent-with-background-noise" },
  "/blog/ai-answering-service-cost-per-month": { title: "How Much Does an AI Answering Service Cost Per Month?", description: "A full breakdown of what a budget AI answering service actually costs per month in 2026, including hidden fees most providers do not mention.", canonical: "https://callacy.com/blog/ai-answering-service-cost-per-month" },
  "/blog/low-cost-virtual-receptionist": { title: "Cheapest Virtual Receptionist for Small Business", description: "A real look at affordable virtual receptionists for small business: true pricing, hidden overage fees, and how to pick a plan that won't surprise you later.", canonical: "https://callacy.com/blog/low-cost-virtual-receptionist" },
  "/blog/best-ai-receptionist-dental-clinics": { title: "Best AI Receptionist for Dental Clinics in 2026", description: "Compare the best AI receptionists for dental clinics in 2026, including pricing, Dentrix and Open Dental integration, ROI, and the right fit for your practice.", canonical: "https://callacy.com/blog/best-ai-receptionist-dental-clinics" },
  "/blog/best-ai-receptionist-law-firms": { title: "Best AI Receptionist for Law Firms", description: "Paying a lot for a legal answering service but still getting bad intake notes? Here's a real comparison of the AI receptionists actually built for law firms in 2026.", canonical: "https://callacy.com/blog/best-ai-receptionist-law-firms" },
  "/blog/best-ai-receptionist-for-small-business": { title: "8 Best AI Receptionist for Small Business in 2026", description: "Compare the 8 best AI receptionist solutions for small businesses in 2026. See pricing, pros, features, appointment booking, and CRM integrations.", canonical: "https://callacy.com/blog/best-ai-receptionist-for-small-business" },
  "/blog/ai-medical-receptionist-2026": { title: "7 Best AI Medical Receptionists for Clinics in 2026", description: "Compare the 7 best AI medical receptionists for 2026, HIPAA compliance, EHR sync, and real patient trust data, so you pick the right one the first time.", canonical: "https://callacy.com/blog/ai-medical-receptionist-2026" },
  "/blog/ai-voice-agent-for-property-management": { title: "5 Best AI Voice Agents for Property Management (2026)", description: "Missed calls mean missed leases and late-night emergencies nobody caught. Compare the top AI voice agents for property managers in 2026.", canonical: "https://callacy.com/blog/ai-voice-agent-for-property-management" },
  "/blog/ai-answering-service-auto-repair": { title: "AI Answering Service for Auto Repair Shops (2026 Guide)", description: "Stop losing repair orders to missed calls. See the 5 best AI answering services for auto repair shops in 2026, real pricing, and what to avoid.", canonical: "https://callacy.com/blog/ai-answering-service-auto-repair" },
  "/blog/startups-ai-receptionist-phone-support": { title: "How Startups Scale 24/7 Phone Support with AI Receptionist Tools", description: "Discover how modern startups leverage AI receptionist tools to automate call routing, handle high call volumes, and deliver seamless 24/7 customer support.", canonical: "https://callacy.com/blog/startups-ai-receptionist-phone-support" },
  "/blog/best-ai-scheduling-assistant-software": { title: "Best AI Scheduling Assistant Software for Small Business", description: "Manual scheduling eats 5+ hours a week. See which AI scheduling tools actually save that time for small businesses, and which ones just add another app to manage.", canonical: "https://callacy.com/blog/best-ai-scheduling-assistant-software" },
  "/blog/how-to-build-ai-voice-agent": { title: "How to Build an AI Voice Agent", description: "Build AI voice agents in 2026 using STT, TTS, LLMs, telephony, low-latency architecture, and scalable deployment for real-time business conversations.", canonical: "https://callacy.com/blog/how-to-build-ai-voice-agent" },
  "/blog/how-to-choose-best-ai-voice-agent-business": { title: "How to Choose the Best AI Voice Agent for Your Business", description: "The complete buyer's framework for how to choose the best AI voice agent for your business in 2026, with platform tiers, pricing, integrations and key features.", canonical: "https://callacy.com/blog/how-to-choose-best-ai-voice-agent-business" },
  "/blog/best-ai-answering-for-home-service": { title: "Best AI Answering for Home Service Businesses", description: "Answering the phone was never the real problem. Here's the decision framework for picking an AI answering service that actually captures the job, not just the call.", canonical: "https://callacy.com/blog/best-ai-answering-for-home-service" },
  "/blog/signs-your-business-needs-ai-receptionist": { title: "AI Receptionist for Business: 7 Signs You Need One (2026)", description: "Missing after-hours calls or struggling with front-desk overload? Discover 7 critical signs your business needs an AI receptionist to capture leads and boost bookings 24/7.", canonical: "https://callacy.com/blog/signs-your-business-needs-ai-receptionist" },
  "/blog/what-are-the-best-ai-voice-agents": { title: "What Are the Best AI Voice Agents", description: "Discover the best AI voice agents in 2026 for customer support, call automation, scheduling, and smarter business communication.", canonical: "https://callacy.com/blog/what-are-the-best-ai-voice-agents" },
  "/blog/lawyer-virtual-receptionist-tro-triage-conflict-checks": { title: "Lawyer Virtual Receptionist: TRO Triage & Emergency Intake", description: "Discover how a virtual receptionist handles legal TRO triage, automated conflict checks, and urgent emergency intake to secure high-priority law firm leads.", canonical: "https://callacy.com/blog/lawyer-virtual-receptionist-tro-triage-conflict-checks" },
  "/blog/automated-answering-service-for-small-business": { title: "Automated Answering Service for Small Businesses in 2026", description: "Discover how an automated answering service for small businesses captures leads, books appointments 24/7, and eliminates missed calls at a fraction of the cost.", canonical: "https://callacy.com/blog/automated-answering-service-for-small-business" },
  "/blog/ai-receptionist-vs-chatbot-differences": { title: "AI Receptionist vs. Chatbot: Key Differences Explained (2026)", description: "Wondering how AI receptionists differ from standard chatbots? Compare voice vs. text automation, key features, and find out which fits your business best.", canonical: "https://callacy.com/blog/ai-receptionist-vs-chatbot-differences" },
  "/blog/us-best-ai-receptionist-small-business": { title: "Best AI Receptionist for Small Business in the US | Callacy", description: "Compare the best AI receptionist solutions for small businesses in the US. See pricing, features, and which platform is right for you in 2026.", canonical: "https://callacy.com/blog/us-best-ai-receptionist-small-business" },
};

// ─── HTML meta rewriter ───────────────────────────────────────────────────────

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

class MetaRewriter {
  private meta: RouteMeta;
  private titleDone = false;

  constructor(meta: RouteMeta) { this.meta = meta; }

  element(el: Element) {
    const tag = el.tagName.toLowerCase();

    if (tag === 'title' && !this.titleDone) {
      el.setInnerContent(this.meta.title);
      this.titleDone = true;
      return;
    }

    if (tag === 'meta') {
      const name = el.getAttribute('name') || '';
      const prop = el.getAttribute('property') || '';

      if (name === 'description') { el.setAttribute('content', esc(this.meta.description)); return; }
      if (prop === 'og:title')    { el.setAttribute('content', esc(this.meta.title)); return; }
      if (prop === 'og:description') { el.setAttribute('content', esc(this.meta.description)); return; }
      if (prop === 'og:url')      { el.setAttribute('content', esc(this.meta.canonical)); return; }
      if (name === 'twitter:title')   { el.setAttribute('content', esc(this.meta.title)); return; }
      if (name === 'twitter:description') { el.setAttribute('content', esc(this.meta.description)); return; }
    }

    if (tag === 'link') {
      const rel = el.getAttribute('rel') || '';
      if (rel === 'canonical') { el.setAttribute('href', esc(this.meta.canonical)); }
    }
  }
}

// ─── SEO Automation blog API (one blog per region) ─────────────────────────────

const BLOG_API_BASE = 'https://a69ecfb0-c65e-4060-9e55-00b15facc488-00-1deg0b4zhi9hj.picard.replit.dev';

/** Region path prefix ('' = main US site) → site key. Keep in sync with src/lib/blogApi.ts. */
const BLOG_SITE_KEYS: Record<string, string> = {
  '': '0a44c779b07f605f95',
  au: '9136eed7a500a48de4',
  ca: '895baa18f2f44b30eb',
  nz: '7291457f459b6b82af',
  uk: '44ffb7cda318f2ab0b',
};

/** '/blog' or '/au/blog'. */
const blogPathFor = (region: string) => (region ? `/${region}/blog` : '/blog');

/** '/au/blog/x' → { region: 'au', slug: 'x' }; '/blog/x' → { region: '', slug: 'x' }. */
function matchBlogArticle(pathname: string): { region: string; slug: string } | null {
  const m = pathname.match(/^(?:\/(au|ca|nz|uk))?\/blog\/([^/]+)$/);
  return m ? { region: m[1] ?? '', slug: m[2] } : null;
}

/** '/sitemap.xml' → '', '/au/sitemap.xml' → 'au'; null for anything else. */
function matchSitemap(pathname: string): string | null {
  const m = pathname.match(/^(?:\/(au|ca|nz|uk))?\/sitemap\.xml$/);
  return m ? m[1] ?? '' : null;
}

interface ApiArticle {
  slug: string;
  title: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
  meta: { title: string; description: string; canonicalUrl: string };
  image: { url: string; alt: string } | null;
  html: string;
  schema: Record<string, unknown>[];
}

/** Fetch via the edge cache so every page view doesn't hit the API. */
function blogApiFetch(path: string): Promise<Response> {
  return fetch(`${BLOG_API_BASE}${path}`, { cf: { cacheTtl: 60, cacheEverything: true } } as RequestInit);
}

async function getApiArticle(region: string, slug: string): Promise<ApiArticle | null> {
  try {
    const res = await blogApiFetch(`/api/v1/blogs/${encodeURIComponent(slug)}?site=${BLOG_SITE_KEYS[region]}`);
    if (!res.ok) return null;
    return ((await res.json()) as { article: ApiArticle }).article;
  } catch {
    return null;
  }
}

async function listApiArticles(region: string): Promise<{ slug: string; updatedAt: string }[]> {
  const out: { slug: string; updatedAt: string }[] = [];
  try {
    for (let page = 1, totalPages = 1; page <= totalPages && page <= 20; page++) {
      const res = await blogApiFetch(`/api/v1/blogs?site=${BLOG_SITE_KEYS[region]}&page=${page}&limit=50`);
      if (!res.ok) break;
      const body = (await res.json()) as { articles: { slug: string; updatedAt: string }[]; pagination: { totalPages: number } };
      out.push(...body.articles);
      totalPages = body.pagination.totalPages;
    }
  } catch { /* serve whatever was collected */ }
  return out;
}

/** Writes the article's head tags and body HTML into the SPA shell, so View
 *  Source and non-JS crawlers get the real article. React replaces #root. */
function injectApiArticle(response: Response, article: ApiArticle, canonical: string): Response {
  const meta: RouteMeta = { title: article.meta.title, description: article.meta.description, canonical };
  const rewriter = new MetaRewriter(meta);
  const extraHead =
    `<meta property="og:type" content="article" />` +
    `<meta property="article:published_time" content="${esc(article.publishedAt)}" />` +
    `<meta property="article:modified_time" content="${esc(article.updatedAt)}" />` +
    (article.image ? `<meta property="og:image" content="${esc(article.image.url)}" /><meta name="twitter:image" content="${esc(article.image.url)}" />` : '') +
    article.schema
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`)
      .join('');

  return new HTMLRewriter()
    .on('title', rewriter)
    .on('meta', {
      element(el) {
        const prop = el.getAttribute('property') || '';
        const name = el.getAttribute('name') || '';
        // Replaced by the article-specific versions appended below.
        if (prop === 'og:type' || prop === 'og:image' || name === 'twitter:image') { el.remove(); return; }
        rewriter.element(el);
      },
    })
    .on('link[rel="canonical"]', rewriter)
    .on('head', { element(el) { el.append(extraHead, { html: true }); } })
    .on('div#root', {
      element(el) {
        el.setInnerContent(
          `<main style="max-width:760px;margin:0 auto;padding:7rem 1rem 5rem"><div class="blog-content prose prose-lg max-w-none">${article.html}</div></main>`,
          { html: true }
        );
      },
    })
    .transform(response);
}

/** '/blog' → '', '/au/blog' → 'au' (with or without a trailing slash); null for anything else. */
function matchBlogList(pathname: string): string | null {
  const m = pathname.match(/^(?:\/(au|ca|nz|uk))?\/blog\/?$/);
  return m ? m[1] ?? '' : null;
}

/** Every post of a region's blog as a link: API articles first (newest first), then hand-written pages. */
async function blogListLinks(region: string): Promise<{ href: string; title: string }[]> {
  const base = blogPathFor(region);
  const links: { href: string; title: string }[] = [];
  try {
    for (let page = 1, totalPages = 1; page <= totalPages && page <= 20; page++) {
      const res = await blogApiFetch(`/api/v1/blogs?site=${BLOG_SITE_KEYS[region]}&page=${page}&limit=50`);
      if (!res.ok) break;
      const body = (await res.json()) as { articles: { slug: string; title: string }[]; pagination: { totalPages: number } };
      links.push(...body.articles.map((a) => ({ href: `${base}/${a.slug}`, title: a.title })));
      totalPages = body.pagination.totalPages;
    }
  } catch { /* serve whatever was collected */ }

  // Hand-written posts already listed in ROUTE_META for this region.
  const seen = new Set(links.map((l) => l.href));
  for (const [path, meta] of Object.entries(ROUTE_META)) {
    if (path.startsWith(`${base}/`) && !seen.has(path)) links.push({ href: path, title: meta.title });
  }
  return links;
}

/** Writes the blog list's meta tags and a plain list of post links into the SPA shell,
 *  so crawlers find every post from the list page. React replaces #root when it loads. */
function injectBlogList(response: Response, region: string, links: { href: string; title: string }[]): Response {
  const path = blogPathFor(region);
  const meta: RouteMeta = ROUTE_META[path] ?? {
    title: 'Blog | AI Receptionist & Voice AI Insights | Callacy',
    description: 'Articles on AI receptionists, voice AI and call automation from Callacy.',
    canonical: `https://callacy.com${path}`,
  };
  const html =
    `<main><h1>${esc(meta.title)}</h1><ul>` +
    links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.title)}</a></li>`).join('') +
    `</ul></main>`;
  const rewriter = new MetaRewriter(meta);
  return new HTMLRewriter()
    .on('title', rewriter)
    .on('meta', rewriter)
    .on('link', rewriter)
    .on('div#root', { element(el) { el.setInnerContent(html, { html: true }); } })
    .transform(response);
}

// ─── Main handler ─────────────────────────────────────────────────────────────

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/$/, '') || '/';

  const cfCountry = (request as Request & { cf?: { country?: string } }).cf?.country;

  // ── 1. Geo redirect ──────────────────────────────────────────────────────────
  if (cfCountry) {
    if (pathname === '' || pathname === '/') {
      const targetPath = GEO_MAP[cfCountry];
      if (targetPath) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: new URL(targetPath, url.origin).toString(),
            'Cache-Control': 'no-store, no-cache',
          },
        });
      }
    }

    // ── 2. Pricing geo enforcement ─────────────────────────────────────────────
    if (pathname === '/pricing') {
      const requiredCode = PRICING_COUNTRY[cfCountry];
      if (requiredCode) {
        const currentCode = url.searchParams.get('country');
        if (currentCode !== requiredCode) {
          url.searchParams.set('country', requiredCode);
          return new Response(null, {
            status: 302,
            headers: {
              Location: url.toString(),
              'Cache-Control': 'no-store, no-cache',
            },
          });
        }
      }
    }
  }

  // ── 3. Get the original response ─────────────────────────────────────────────
  const response = await next();

  // ── 3b. Sitemaps: append each region's live API articles to its own sitemap ──
  const sitemapRegion = matchSitemap(pathname);
  if (sitemapRegion !== null && response.ok && (response.headers.get('content-type') || '').includes('xml')) {
    const base = `https://callacy.com${blogPathFor(sitemapRegion)}`;
    const [xml, articles] = await Promise.all([response.text(), listApiArticles(sitemapRegion)]);
    const entries = articles
      .filter((a) => !xml.includes(`<loc>${base}/${a.slug}</loc>`))
      .map((a) => `<url><loc>${base}/${esc(a.slug)}</loc><lastmod>${a.updatedAt.slice(0, 10)}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`)
      .join('');
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    return new Response(xml.replace('</urlset>', `${entries}</urlset>`), { status: response.status, headers });
  }

  // Only rewrite HTML responses
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) return response;

  // ── 3c. Blog list pages: meta tags plus a crawlable list of every post ────────
  const listRegion = matchBlogList(pathname);
  if (listRegion !== null) {
    return injectBlogList(response, listRegion, await blogListLinks(listRegion));
  }

  // ── 4. Look up meta for this route ───────────────────────────────────────────
  const meta = ROUTE_META[pathname];
  if (!meta) {
    // Blog article not hand-written here — try that region's SEO Automation API.
    const blog = matchBlogArticle(pathname);
    if (blog) {
      const article = await getApiArticle(blog.region, blog.slug);
      if (article) return injectApiArticle(response, article, `https://callacy.com${pathname}`);
    }
    return response; // Unknown route — serve as-is with default meta
  }

  // ── 5. Rewrite meta tags via HTMLRewriter ─────────────────────────────────────
  const rewriter = new MetaRewriter(meta);
  return new HTMLRewriter()
    .on('title', rewriter)
    .on('meta', rewriter)
    .on('link[rel="canonical"]', rewriter)
    .transform(response);
};
