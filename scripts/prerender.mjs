#!/usr/bin/env node
/**
 * Pre-render script: generates per-route index.html files with correct meta tags.
 * Netlify and vite preview both serve dist/<route>/index.html when the file exists,
 * so Ctrl+U and social crawlers see the right title/description/canonical.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '../dist');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

function esc(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function render(title, description, canonical) {
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/,  `$1${esc(description)}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/,  `$1${esc(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/,  `$1${esc(description)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/,  `$1${canonical}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/,  `$1${canonical}$2`);
}

function write(routePath, title, description) {
  const canonical = `https://callacy.com${routePath}`;
  const html = render(title, description, canonical);
  const dir = path.join(distDir, routePath.replace(/^\//, ''));
  // If a file already exists at this path (e.g. dist/index.html for "/"), skip
  if (fs.existsSync(dir) && fs.statSync(dir).isFile()) return;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
}

// ─── ROUTE MANIFEST ───────────────────────────────────────────────────────────

const routes = [
  // ── Landing pages ──────────────────────────────────────────────────────────
  ['/us', 'Callacy | AI Receptionist for Every Business, 24/7', 'Callacy is an affordable virtual answering service that picks up every business call in a natural human voice, books appointments, and runs on autopilot.'],
  ['/uk', 'AI Phone Agents for UK Businesses | Callacy AI', 'Callacy AI brings intelligent AI phone agents to UK businesses. Handle inbound & outbound calls 24/7. Plans from £99/month excl. VAT.'],
  ['/au', 'AI Phone Agents for Australian Businesses | Callacy AI', 'Callacy AI brings intelligent AI phone agents to Australian businesses. Handle inbound & outbound calls 24/7. Plans from A$149/month excl. GST.'],
  ['/nz', 'AI Phone Agents for New Zealand Businesses | Callacy AI', 'Callacy AI brings intelligent AI phone agents to New Zealand businesses. Handle inbound & outbound calls 24/7. Plans from NZ$149/month excl. GST.'],
  ['/ca', 'AI Phone Agents for Canadian Businesses | Callacy AI', 'Callacy AI brings intelligent AI phone agents to Canadian businesses. Handle inbound & outbound calls 24/7. Plans from C$149/month excl. taxes.'],

  // ── Core pages ─────────────────────────────────────────────────────────────
  ['/pricing',    'Pricing | Callacy AI Phone Agent Plans', 'Simple, transparent pricing for AI phone agents. Start free, scale as you grow. Plans for every business size.'],
  ['/au/pricing', 'Pricing | Callacy AI Phone Agent Plans', 'Simple, transparent pricing for AI phone agents in Australia. Plans from A$149/month excl. GST.'],
  ['/about',      'About Callacy | AI Phone Agent Company', 'Learn about Callacy — the team building human-like AI voice agents that help businesses never miss a call.'],
  ['/au/about',   'About Callacy | AI Phone Agent Company', 'Learn about Callacy — the team building human-like AI voice agents that help businesses never miss a call.'],
  ['/zoom-integration', 'Callacy Zoom App – Setup & Support', 'How to add, use and remove the Callacy Zoom app: connect your Zoom account, book demo meetings, and disconnect.'],
  ['/contact-us', 'Contact Callacy | Get in Touch', 'Contact the Callacy team. We help businesses set up AI phone agents that answer every call, 24/7.'],
  ['/au/contact', 'Contact Callacy | Get in Touch', 'Contact the Callacy team. We help businesses set up AI phone agents that answer every call, 24/7.'],
  ['/affiliates', 'Callacy Affiliate Program | Earn 28% Recurring Commission', 'Join the Callacy affiliate program and earn up to 28% recurring commission on every referral. No cap, 48-hour approval, outreach tools included.'],
  ['/careers',    'Careers at Callacy | Join Our Team', 'Join the Callacy team and help build the future of AI-powered business communication.'],
  ['/docs',       'Callacy API Docs | AI Voice Agent Developer Reference', 'Comprehensive documentation for the Callacy AI platform — API reference, agent configuration, campaigns, appointments, contacts CRM, and automation workflows.'],
  ['/au/docs',    'Callacy API Docs | AI Voice Agent Developer Reference', 'Comprehensive documentation for the Callacy AI platform — API reference, agent configuration, campaigns, appointments, contacts CRM, and automation workflows.'],
  ['/privacy',    'Privacy Policy | Callacy', 'Read the Callacy privacy policy to understand how we collect, use, and protect your data.'],
  ['/au/privacy', 'Privacy Policy | Callacy', 'Read the Callacy privacy policy to understand how we collect, use, and protect your data.'],
  ['/terms',      'Terms of Service | Callacy', 'Read the Callacy terms of service governing the use of our AI phone agent platform.'],
  ['/au/terms',   'Terms of Service | Callacy', 'Read the Callacy terms of service governing the use of our AI phone agent platform.'],
  ['/security',   'Security | Callacy', 'How Callacy protects your business data and call recordings with enterprise-grade security.'],
  ['/au/security','Security | Callacy', 'How Callacy protects your business data and call recordings with enterprise-grade security.'],
  ['/gdpr',       'GDPR Compliance | Callacy', 'Callacy GDPR compliance information for businesses operating in the EU and UK.'],
  ['/au/gdpr',    'GDPR Compliance | Callacy', 'Callacy GDPR compliance information for businesses operating in Australia.'],
  ['/cookies',    'Cookie Policy | Callacy', 'Read the Callacy cookie policy to understand how we use cookies on our website.'],
  ['/au/cookies', 'Cookie Policy | Callacy', 'Read the Callacy cookie policy to understand how we use cookies on our website.'],

  // ── Feature pages ──────────────────────────────────────────────────────────
  ['/missed-call-automation',  'Missed Call Automation with AI | Callacy', 'Automate missed call follow-ups with AI. Callacy calls back instantly, qualifies leads, and books appointments without any manual effort.'],
  ['/voice-workflow-automation','Voice Workflow Automation Platform | Callacy', 'Automate phone calls with AI that understands intent and triggers workflows. Callacy turns conversations into actions — bookings, quotes, escalations.'],
  ['/white-label-ai-calling',  'White Label AI Calling Platform for Agencies | Callacy', 'Launch your own white-label AI calling platform. Resell AI phone agents under your brand with full billing, client management, and branding control.'],

  // ── Blog index ─────────────────────────────────────────────────────────────
  ['/blog',    'Blog | AI Phone Agent Insights & Resources | Callacy', 'Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides.'],
  ['/au/blog', 'Blog | AI Phone Agent Insights & Resources | Callacy', 'Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides.'],

  // ── Industries (US) ────────────────────────────────────────────────────────
  ['/industries',              'AI Voice Solutions for Every Industry | Callacy AI', 'Automate inbound calls, outbound outreach, lead qualification, and customer support with intelligent AI voice agents.'],
  ['/industries/healthcare',   'AI Receptionist for Healthcare | Callacy AI', 'Transform your healthcare practice with AI phone agents. Handle appointments, reduce wait times, and ensure 24/7 patient care.'],
  ['/industries/real-estate',  'AI Receptionist for Real Estate | Callacy AI', 'Every missed call is a missed listing or commission. Callacy AI handles buyer inquiries, rental questions, and seller calls 24/7.'],
  ['/industries/plumbing',     'AI Receptionist for Plumbing | Callacy AI', 'AI receptionist for plumbing businesses that answers every call 24/7, books jobs, and dispatches technicians automatically.'],
  ['/industries/education',    '24/7 AI Receptionist for Schools & Colleges | Callacy', 'AI receptionist for schools and colleges that handles enrolment inquiries, fee questions, and appointment bookings 24/7.'],
  ['/industries/hvac',         'AI Receptionist for HVAC Companies | Callacy AI', 'AI receptionist for HVAC companies that answers every call 24/7, books service appointments, and dispatches technicians automatically.'],
  ['/industries/law-firm',     'AI Receptionist for Law Firms | Callacy AI', 'Never miss a client call again. Callacy AI receptionist answers every call 24/7, qualifies leads, and books consultations.'],
  ['/industries/resturant',    'AI Phone Answering for Restaurants | Callacy', 'AI phone answering for restaurants that handles reservations, menu inquiries, and waitlist calls around the clock.'],
  ['/industries/automotive',   'AI Receptionist for Auto Repair Shops | Callacy', 'AI receptionist for auto repair shops that handles customer calls 24/7, books service appointments, and routes urgent calls.'],
  ['/industries/salon-and-spa','AI Phone Agents for Salons and Spa | Callacy AI', 'AI phone agents for salons and spas that handle appointment requests, stylist availability questions, and rebooking calls automatically.'],
  ['/industries/electrician',  'AI Receptionist for Electricians | Callacy', 'AI receptionist for electricians that answers every call 24/7, books jobs, and routes urgent requests instantly.'],
  ['/industries/locksmith',    'AI Receptionist for Locksmiths | Callacy', 'AI receptionist for locksmiths that handles emergency lockout calls and dispatch requests around the clock.'],

  // ── Industries (AU) ────────────────────────────────────────────────────────
  ['/au/industries',                   'AI Voice Solutions for Every Industry | Callacy AI', 'Automate inbound calls, outbound outreach, lead qualification, and customer support with intelligent AI voice agents.'],
  ['/au/industries/healthcare',        'AI Phone Agents for Healthcare | Callacy AI', 'Transform your healthcare practice with AI phone agents. Handle appointments, reduce wait times, and ensure 24/7 patient care.'],
  ['/au/industries/financial-services','AI Phone Agents for Financial Services | Callacy AI', 'AI receptionist for the financial industry that answers every inbound call 24/7, qualifies leads, and books consultations.'],
  ['/au/industries/legal',             'AI Phone Agents for Law Firms | Callacy AI', 'Never miss a client call or consultation booking again. Callacy AI receptionist answers every call 24/7 and qualifies leads.'],
  ['/au/industries/e-commerce',        'AI Phone Agents for Ecommerce & Retail | Callacy AI', 'AI receptionist for ecommerce and retail that answers every inbound call 24/7, qualifies leads, and handles order enquiries.'],
  ['/au/industries/hospital-travel',   'AI Phone Agents for Hospital & Travel | Callacy AI', 'AI receptionist for hospital and travel businesses that answers every inbound call 24/7 and books appointments.'],
  ['/au/industries/tradies',           'AI Phone Agents for Tradies | Callacy AI', 'AI receptionist for trades businesses that answers every call 24/7, books jobs, and escalates urgent requests instantly.'],
  ['/au/industries/automative',        'AI Receptionist for Automotive | Callacy AI', 'AI receptionist for auto repair shops that handles every customer call 24/7 and books service appointments.'],
  ['/au/industries/government',        'AI Receptionist for Government | Callacy AI', 'AI receptionist for government offices that answers every community call 24/7, books appointments, and handles routine enquiries.'],
  ['/au/industries/real-estate',       'AI Phone Agents for Real Estate | Callacy AI', 'Every missed call is a missed listing or commission. Callacy AI handles buyer inquiries and seller calls 24/7.'],
  ['/au/industries/recruitment-hr',    'AI Receptionist for HR Recruitment Agencies | Callacy AI', 'AI receptionist for HR recruitment agencies that handles every candidate and client call 24/7.'],
  ['/au/industries/security',          'AI Receptionist for Security Companies | Callacy AI', 'AI phone answering for security businesses that handles every call around the clock.'],

  // ── Solutions (US) ─────────────────────────────────────────────────────────
  ['/solutions',                        'AI Business Solutions | Callacy AI', 'Explore Callacy AI solutions — phone answering, outbound calling, appointment booking, lead qualification, and more.'],
  ['/solutions/ai-phone-answering',     'AI Phone Answering for Businesses | Callacy', "Callacy's AI phone answering service answers every inbound call instantly, qualifies leads, and books appointments 24/7. No missed calls."],
  ['/solutions/ai-outbound-calling',    'AI Outbound Calling for Businesses | Callacy', 'AI outbound calling that contacts every prospect, qualifies every lead, and books every appointment automatically — 24/7.'],
  ['/solutions/ai-appointment-booking', 'AI Appointment Booking for Businesses | Callacy', 'AI appointment booking that answers every call instantly, qualifies every caller, and confirms every slot automatically — 24/7.'],
  ['/solutions/ai-lead-qualification',  'AI Lead Qualification for Businesses | Callacy', 'AI lead qualification that answers every inbound call, scores prospects in real time, and books appointments automatically.'],
  ['/solutions/ai-customer-support',    'AI Customer Support for Businesses | Callacy', 'Your business never sleeps when AI customer support is on the job. Instant answers, qualified leads, and booked appointments 24/7.'],
  ['/solutions/ai-workflow-automation', 'AI Workflow Automation for Businesses | Callacy', 'AI workflow automation platform that keeps your phones covered when your team is not around. Real conversations, real outcomes.'],
  ['/solutions/ai-call-center',         'AI Call Center Software | Build a Smarter Call Center | Callacy', 'Build a smarter AI call center that works around the clock. Callacy answers every inbound call on the first ring.'],
  ['/solutions/ai-communication-platform','AI Communication Platform for Businesses | Callacy', 'Callacy is an AI communication platform that turns your phone lines into round-the-clock revenue engines.'],
  ['/solutions/ai-custom-agents',       'AI Custom Agent | Build Your Own AI Agent | Callacy', 'Build your own AI custom agent and never miss a business opportunity again. Put your phones on autopilot 24/7.'],
  ['/solutions/ai-crm-platform',        'AI CRM Platform with Voice AI | Never Miss a Call | Callacy', "Never miss a call again. Callacy is the AI CRM platform that answers on the first ring and books appointments 24/7."],

  // ── Solutions (AU) ─────────────────────────────────────────────────────────
  ['/au/solutions/ai-phone-answering',     'AI Phone Answering — Never Miss a Business Call | Callacy AI', 'Transform your inbound calls into a 24/7 revenue engine. AI answers instantly, qualifies every lead, and books appointments.'],
  ['/au/solutions/ai-outbound-calling',    'AI Outbound Calling — Turn Every Prospect Into a Conversation | Callacy AI', 'Intelligent AI outbound calling agents that reach more leads, run consistent conversations, and book appointments around the clock.'],
  ['/au/solutions/ai-appointment-booking', 'AI Appointment Booking — Never Miss an Opportunity | Callacy AI', 'AI appointment booking that answers every call instantly and confirms every slot automatically — 24/7, with no setup fee.'],
  ['/au/solutions/ai-lead-qualification',  'AI Lead Qualification — Never Miss a Lead | Callacy AI', 'Callacy qualifies every inbound caller, captures the details that matter, and moves serious prospects forward automatically.'],
  ['/au/solutions/ai-customer-support',    'AI Customer Support — Always On | Callacy AI', 'Your business never sleeps when AI customer support is on the job. Instant answers and booked appointments without adding staff.'],
  ['/au/solutions/ai-workflow-automation', 'AI Workflow Automation — Never Miss a Call | Callacy AI', 'AI workflow automation answers every call instantly, talks to your customers, and books appointments. No extra staff needed.'],
  ['/au/solutions/ai-crm-platform',        'AI CRM Platform — Never Miss a Call | Callacy AI', "Never miss a call again. Callacy is the AI CRM platform that answers on the first ring and books appointments 24/7."],
  ['/au/solutions/ai-call-center',         'AI Call Center — Run Your Inbound Line Without the Headcount | Callacy AI', 'Build a smarter AI call center that works around the clock. Callacy answers every inbound call on the first ring.'],
  ['/au/solutions/ai-custom-agents',       'AI Custom Agents — Deploy AI Agents That Actually Work Like Your Team | Callacy AI', 'Build your own AI custom agent and never miss a business opportunity again. Put your phones on autopilot 24/7.'],
  ['/au/solutions/ai-communication-platform','AI Communication Platform for Every Conversation | Callacy', 'Callacy turns your phone lines into round-the-clock revenue engines. Every inbound call answered in under a second.'],

  // ── Blog posts (US) ────────────────────────────────────────────────────────
  ['/blog/best-ai-receptionist-small-business-in-2026',           '8 Best AI Receptionist for Small Business in 2026 | Callacy', 'Compare the 8 best AI receptionists for small business in 2026. Honest reviews of Smith.ai, Dialzara, Goodcall, Callacy and more.'],
  ['/blog/best-ai-phone-answering-service',                        'Best AI Phone Answering Service | Callacy', 'Looking for the best AI phone answering service? Compare top platforms, features, pricing, and free options for 2026.'],
  ['/blog/what-is-the-best-ai-answering-service',                  'What Is the Best AI Answering Service? | Callacy', 'Looking for the best AI answering service? Compare top platforms, features, pricing, and free options to find the right fit for your business.'],
  ['/blog/how-to-build-ai-voice-agent',                            'How to Build an AI Voice Agent | Callacy', 'Build AI voice agents in 2026 using STT, TTS, LLMs, telephony, low-latency architecture, and scalable deployment.'],
  ['/blog/what-are-the-best-ai-voice-agents',                      'What Are the Best AI Voice Agents | Callacy', 'Discover the best AI voice agents in 2026 for customer support, call automation, scheduling, and smarter business communication.'],
  ['/blog/best-ai-phone-call-agent-with-background-noise',         'Best AI Phone Call Agent With Background Noise | Callacy', 'Find the best AI phone call agent that handles background noise clearly. Compare top platforms for 2026.'],
  ['/blog/5-disadvantages-of-ai',                                  'What Are the 5 Disadvantages of AI? | Callacy', 'Explore the 5 key disadvantages of AI in business communication and how to mitigate them effectively.'],
  ['/blog/top-rated-ai-outbound-calling-software-for-business',    'Top-Rated AI Outbound Calling Software for Business (2026 Guide) | Callacy', 'Compare the top-rated AI outbound calling software for business in 2026. Features, pricing, and which platform fits your needs.'],
  ['/blog/best-ai-appointment-booking-healthcare',                  'Best AI Appointment Booking for Healthcare', 'Discover the best AI appointment booking solutions for healthcare in 2026. Compare features, pricing, and HIPAA considerations.'],
  ['/blog/best-ai-scheduling-assistants',                          'Best AI Scheduling Assistants in 2026', 'Discover the best AI scheduling assistants for 2026. Compare Motion, Reclaim, Calendly, and Clockwise — pricing and features.'],
  ['/blog/best-ai-agent-for-customer-service',                     'Best AI Agent for Customer Service: 2026 Guide for U.S.', 'Compare the best AI agents for customer service in 2026. Features, pricing, and which platform fits your US business.'],
  ['/blog/best-ai-receptionist-for-law-firms',                     'Best AI Receptionist for Law Firms in 2026 (USA Guide)', 'The firm that answers wins. Learn how an AI receptionist handles legal intake 24/7, books clients, and captures every US lead.'],
  ['/blog/how-to-choose-the-best-ai-receptionist-for-home-services','Best AI Receptionist for Home Services', 'How to choose the best AI receptionist for home services. Compare features, pricing, and integration options for 2026.'],
  ['/blog/best-ai-receptionist-tools-startups-in-san-francisco',   'Best AI Receptionist Tools for Startups in San Francisco | Callacy', 'Stop losing leads to missed calls. Compare the best AI receptionist tools for startups in San Francisco for 2026.'],
  ['/blog/2am-missed-calls-no-answer',                             '2 AM Missed Calls: What Happens When No One Answers? | Callacy', 'Discover what really happens when your business misses calls at 2 AM — and how AI receptionists capture those high-intent leads.'],
  ['/blog/what-is-the-difference-between-an-ai-receptionist-and-a-chatbot', 'Difference Between an AI Receptionist and a Chatbot | Callacy', 'Discover the real difference between AI receptionists and chatbots, how businesses use them, and why voice AI wins for call handling.'],
  ['/blog/signs-your-business-needs-ai-receptionist',              'Top 7 Signs Your Business Needs an AI Receptionist Right Now | Callacy', 'Is your business missing calls, losing leads, or burning out staff? Here are the top 7 signs you need an AI receptionist.'],
  ['/blog/ai-receptionist-for-dentists',                           'AI Receptionist for Dentists in 2026 | Callacy', 'The best AI receptionist for dental clinics answers every patient call 24/7, books appointments, and handles routine inquiries.'],
  ['/blog/best-ai-receptionist-dental-clinics',                    'Best AI Receptionist for Dental Clinics in 2026', 'Compare the best AI receptionists for dental clinics in 2026. Features, pricing, and HIPAA considerations.'],
  ['/blog/ai-receptionist-plumbing-businesses-san-francisco',      'AI Receptionist for Plumbing Businesses in San Francisco | Callacy', 'The best AI receptionist for plumbing businesses in San Francisco answers every call 24/7 and dispatches technicians automatically.'],
  ['/blog/how-to-choose-best-ai-voice-agent-business',             'How to Choose the Best AI Voice Agent for Your Business | Callacy', 'The complete buyer framework for choosing the best AI voice agent for your business in 2026 — tiers, pricing, integrations.'],
  ['/blog/phone-answering-mistakes-small-businesses',               '10 Phone Answering Mistakes Small Businesses Make in 2026 | Callacy', 'Phone answering mistakes are costing small businesses thousands in lost revenue. Discover the 10 most common call handling errors and exactly how to fix them in 2026.'],
  ['/blog/callacy-vs-smith-ai',                                     'Callacy vs Smith.ai: Compare Features, Pricing & ROI | Callacy', 'Comparing Callacy vs Smith.ai for your business? Read this unbiased breakdown of features, pricing, lead capture, and ROI before you decide. Written for USA businesses in 2026.'],
  ['/blog/callacy-vs-avoca',                                        'Callacy vs Avoca: Which AI Receptionist Is Right for Your Business in 2026 | Callacy', "Callacy and Avoca are both AI receptionists, but they serve very different businesses. Here's an honest side-by-side comparison to help you choose the right one."],

  // ── Blog posts (AU) ────────────────────────────────────────────────────────
  ['/au/blog/the-anatomy-of-an-ai-phone-agent',                                           'The Anatomy of an AI Phone Agent | Callacy', 'Break down exactly how an AI phone agent works — from voice recognition to response generation and call handling.'],
  ['/au/blog/how-ai-phone-agents-handle-multiple-calls',                                   'How AI Phone Agents Handle Multiple Calls at the Same Time | Callacy', 'Learn how AI phone agents manage concurrent calls without dropping quality, hold times, or missed opportunities.'],
  ['/au/blog/stop-outbound-calls-spam-ai-phone-agents',                                    'How to Stop Outbound Call Spam with AI Phone Agents | Callacy', 'Learn how AI phone agents prevent spam complaints, maintain compliance, and run ethical outbound calling campaigns.'],
  ['/au/blog/agentic-ai-handling-calls-without-human-help',                                'Agentic AI Is Here and It Is Handling Calls Without Human Help', 'Agentic AI is now managing complete phone call workflows without any human intervention. Here is what that means for your business.'],
  ['/au/blog/ai-phone-agents-ultimate-guide-scaling-business-calls',                       'AI Phone Agents: The Ultimate Guide to Scaling Business Calls | Callacy', 'The complete guide to using AI phone agents to scale business calls without losing the human feel.'],
  ['/au/blog/ai-receptionists-vs-human-employees-business-growth',                         'AI Receptionists vs Human Employees: Which Is More Effective for Business Growth?', 'Compare AI receptionists vs human employees for business growth — costs, performance, availability, and ROI in 2026.'],
  ['/au/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai',               'How Healthcare, Legal and Real Estate Businesses Automate Appointments With Callacy AI', 'See how healthcare, legal, and real estate businesses use Callacy AI to automate appointment booking and never miss a client call.'],
  ['/au/blog/types-of-ai-agents-and-how-to-choose',                                        'What Types of AI Agents Exist and How to Choose the Right One | Callacy', 'Explore the different types of AI agents and how to select the right one for your business needs in 2026.'],
  ['/au/blog/how-voice-ai-powers-smarter-call-management-for-receptionists',               'How Voice AI Improves Call Management for Receptionists Now | Callacy', 'Discover how voice AI is transforming call management for receptionists — better routing, faster responses, and fewer missed calls.'],
  ['/au/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies','$50K vs $97: Real AI Voice Agent Math for Agencies | Callacy', 'Should you custom-build an AI voice agent for $50K or use a $97/month white-label platform? The real math for agencies.'],
  ['/au/blog/ai-agents-in-modern-customer-support',                                         'The Role of AI Agents in Modern Customer Support', 'How AI agents are transforming modern customer support — faster responses, 24/7 availability, and lower costs.'],
  ['/au/blog/ai-call-monitoring-quality-call-automation-platforms',                         'How AI Call Monitoring Ensures Quality in Call Automation Platforms', 'AI call monitoring keeps quality high in automated call platforms — real-time analysis, transcription, and performance tracking.'],
  ['/au/blog/callacy-ai-intelligent-phone-workflows',                                       'Callacy AI: Managing Intelligent Phone Workflows', 'How Callacy AI manages intelligent phone workflows to automate calls, route leads, and book appointments automatically.'],
  ['/au/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026','The Ultimate White Label Voice AI Checklist for 2026 | Callacy', '25 features every agency must demand from a white-label voice AI platform in 2026. The complete checklist.'],
  ['/au/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook',    'How to Sell AI Voice Agents to Local Businesses in 2026', 'The complete 2026 playbook for selling AI voice agents to local businesses — pricing, objections, and closing strategies.'],
  ['/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared',             'Answering Service Cost vs AI Phone Agents in 2026', 'Compare answering service costs vs AI phone agents in 2026 — pricing, features, and which delivers better ROI.'],
  ['/au/blog/traditional-systems-vs-callacy-ai-solutions',                                  'Traditional Systems vs Callacy AI Solutions | Callacy', 'Compare traditional phone systems vs Callacy AI solutions — cost, reliability, features, and business impact.'],
  ['/au/blog/how-to-build-ai-receptionists',                                                'How to Build AI Receptionists | Callacy', 'Step-by-step guide to building AI receptionists for your business — architecture, tools, and deployment best practices.'],
  ['/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers',                     'How AI Receptionists Help Hospitals and Urgent Care Centers | Callacy', 'AI receptionists handle patient intake, appointment booking, and urgent escalation for hospitals and urgent care centers 24/7.'],
  ['/au/blog/how-to-learn-ai-workflow-automation',                                          "How to Learn AI Workflow Automation | Complete Beginner's Guide 2026 | Callacy", 'The complete beginner guide to learning AI workflow automation in 2026 — tools, resources, and practical steps.'],
  ['/au/blog/how-to-customize-ai-receptionist-for-your-business',                            'How to Customize an AI Receptionist for Your Business | Callacy', "Most businesses never get full value from their AI receptionist because they skip customization. Here's exactly how to set it up for lead capture, bookings, and real revenue growth."],
  ['/au/blog/best-ai-receptionist-for-small-business',                                     'Best AI Receptionist for Small Business | Callacy', 'Looking for the best AI receptionist for a small business? Explore top solutions, pricing, features, and benefits.'],
  ['/au/blog/best-ai-phone-answering-service',                                              'Best AI Phone Answering Service in 2026 | Callacy', 'Compare the best AI phone answering services in 2026. Features, pricing, and which platform fits your business.'],
  ['/au/blog/what-is-an-ai-voice-agent',                                                    'What Is an AI Voice Agent? | Callacy', 'An AI voice agent answers calls, understands speech, and books appointments 24/7. Discover how it works, costs, and top platforms.'],
  ['/au/blog/what-is-ai-powered-scheduling-software',                                       'What is AI-Powered Scheduling Software? | Callacy', 'Learn what AI-powered scheduling software is, how it automates appointment booking, and improves productivity for businesses.'],
  ['/au/blog/ai-call-automation-in-australia',                                              'AI Call Automation in Australia | Callacy', 'How AI call automation is transforming Australian businesses — answering calls, booking appointments, and qualifying leads 24/7.'],
  ['/au/blog/best-ai-phone-agent-services-for-small-businesses',                           'Best AI Phone Agent Services for Small Businesses | Callacy', 'Compare the best AI phone agent services for small businesses. Features, pricing, and which platform fits your needs.'],
  ['/au/blog/best-ai-receptionist-services-in-melbourne',                                   'Best AI Receptionist Services in Melbourne | Callacy', 'Discover the best AI receptionist services in Melbourne. Compare pricing, features, and top providers for Australian businesses.'],
  ['/au/blog/top-ai-receptionist-sydney',                                                   'Top AI Receptionist in Sydney | Callacy', 'Find the top AI receptionist services in Sydney. Compare features, pricing, and providers for Sydney businesses in 2026.'],
  ['/au/blog/how-ai-receptionists-work-australia',                                          'How AI Receptionists Work in Australia | Callacy', 'Learn how AI receptionists work for Australian businesses — call handling, appointment booking, and lead capture 24/7.'],
  ['/au/blog/best-ai-for-business-integration-australia',                                   'Best AI for Business Integration in Australia | Callacy', 'Discover the best AI tools for business integration in Australia. Compare platforms, features, and pricing for 2026.'],
  ['/au/blog/top-ai-receptionist-software-for-hr-departments',                             'Top AI Receptionist Software for HR Departments | Callacy', 'Compare the top AI receptionist software for HR departments — features, pricing, and how to streamline candidate calls.'],
  ['/au/blog/top-ai-voice-solutions-for-customer-service-australia',                       'Top AI Voice Solutions for Customer Service in Australia', 'Compare the top AI voice solutions for customer service in Australia in 2026. Features, pricing, and which platform wins.'],
  ['/au/blog/best-ai-receptionist-for-real-estate-agents',                                 'Best AI Receptionist for Real Estate Agents', 'Never miss a property lead again. The best AI receptionist for real estate agents qualifies callers and books inspections 24/7.'],
  ['/au/blog/best-ai-solutions-for-hospitality',                                            'Best AI Solutions for Hospitality | Callacy', 'Compare the best AI solutions for hospitality businesses — reservations, guest inquiries, and after-hours call handling.'],
  ['/au/blog/ai-receptionist-for-restaurants-australia',                                    'AI Receptionist for Restaurants in Australia | Callacy', 'AI receptionist for Australian restaurants handles reservations, menu inquiries, and waitlist calls around the clock.'],
  ['/au/blog/how-does-an-ai-receptionist-work',                                             'How Does an AI Receptionist Work | Callacy', 'Learn exactly how an AI receptionist works — voice recognition, NLP, call routing, and appointment booking explained.'],
  ['/au/blog/best-ai-receptionist-in-australia',                                            'Best AI Receptionist in Australia | Top Platforms & Costs Compared | Callacy', 'Looking for the best AI receptionist in Australia? Compare top platforms, real costs vs hiring staff, and how to pick the right fit.'],
  ['/au/blog/best-ai-answering-service-law-firms-australia',                               'Best AI Answering Service for Law Firms in Australia | Callacy', 'The best AI answering service for Australian law firms handles client intake 24/7, qualifies leads, and books consultations.'],
  ['/au/blog/best-virtual-answering-services-small-businesses',                            'Best Virtual Answering Services for Small Businesses | Callacy', 'Looking for the best virtual answering services for small businesses? Compare top providers, AI vs human options, and pricing.'],
  ['/au/blog/why-businesses-switching-ai-receptionists-2026',                              'Why Businesses Are Switching to AI Receptionists 2026 | Callacy', 'Never miss a call again. Why businesses are switching to AI receptionists in 2026 — industries leading the shift and costs.'],
  ['/au/blog/ai-receptionist-medical-practice-sydney',                                     'AI Receptionist for Medical Practice in Sydney | Callacy', 'AI receptionist for medical practices in Sydney handles patient calls 24/7, books appointments, and manages urgent escalations.'],
];

// ─── GENERATE ─────────────────────────────────────────────────────────────────

let count = 0;
for (const [routePath, title, description] of routes) {
  try {
    write(routePath, title, description);
    count++;
  } catch (err) {
    console.error(`  ✗ ${routePath}: ${err.message}`);
  }
}

console.log(`✅ Pre-rendered ${count} routes into dist/`);
