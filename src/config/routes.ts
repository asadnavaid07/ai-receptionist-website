/**
 * Single source of truth for all public routes.
 * Add a new entry here → sitemap auto-updates on next build.
 */

export interface RouteConfig {
  path: string;
  priority?: number;        // 0.0 – 1.0 (default 0.5)
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
}

export const SITE_URL = "https://callacy.com";

export const routes: RouteConfig[] = [
  // Core
  { path: "/",                           priority: 1.0, changefreq: "weekly"  },
 
  { path: "/industries",                 priority: 0.9, changefreq: "weekly"  },
  { path: "/docs",                       priority: 0.7, changefreq: "weekly"  },
  { path: "/blog",                       priority: 0.9, changefreq: "daily"   },
  {path: "/about",                     priority: 0.8, changefreq: "daily"  },
  {path: "/pricing",                     priority: 0.8, changefreq: "daily"  },
  // Solutions
  { path: "/solutions",                         priority: 0.9, changefreq: "weekly" },
  { path: "/solutions/ai-phone-answering",      priority: 0.9, changefreq: "weekly" },
  { path: "/solutions/ai-outbound-calling",     priority: 0.9, changefreq: "weekly" },
  { path: "/solutions/ai-lead-qualification",   priority: 0.9, changefreq: "weekly" },
  { path: "/solutions/ai-call-center",          priority: 0.9, changefreq: "weekly" },
  { path: "/solutions/ai-virtual-receptionist", priority: 0.9, changefreq: "weekly" },
  { path: "/solutions/ai-appointment-scheduling", priority: 0.9, changefreq: "weekly" },

  // Comparison guides
  { path: "/comparison/callacy-vs-answerforce", priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-justcall",    priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-allo",       priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-abby-connect", priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-answering-legal", priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-lex-reception", priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-goodcall",   priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-ringcentral-ai-receptionist", priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-quo", priority: 0.8, changefreq: "monthly" },
  { path: "/comparison/callacy-vs-posh", priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/nexa",           priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/answerconnect",  priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/dialzara",       priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/avoca",          priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/answerforce",    priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/goodcall",       priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/my-ai-front-desk", priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/phonely",         priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/rosie-ai",        priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/synthflow-ai",    priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/upfirst",         priority: 0.8, changefreq: "monthly" },
  { path: "/alternative/callbird-ai",     priority: 0.8, changefreq: "monthly" },
  
  // Industries
  { path: "/industries/healthcare",      priority: 0.8, changefreq: "weekly"  },
  { path: "/industries/legal",           priority: 0.8, changefreq: "weekly"  },
  { path: "/industries/real-estate",     priority: 0.8, changefreq: "weekly"  },
  { path: "/industries/home-services",   priority: 0.8, changefreq: "weekly"  },
  { path: "/industries/automotive",      priority: 0.8, changefreq: "weekly"  },
  { path: "/industries/education",       priority: 0.8, changefreq: "weekly"  },
  { path: "/industries/hospitality",     priority: 0.8, changefreq: "weekly"  },
  { path: "/industries/recruitment",     priority: 0.8, changefreq: "weekly"  },


  // Blog posts
  { path: "/blog/ai-call-routing",                                                                       priority: 0.7, changefreq: "monthly" },
  { path: "/blog/-ai-powered-chatbots-help-businesses",                                                  priority: 0.8, changefreq: "monthly" },
  { path: "/blog/handle-missed-calls-with-patients",                                                     priority: 0.8, changefreq: "monthly" },
  { path: "/blog/healthcare-automation-improve-systems",                                                 priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-auto-shop-receptionist",                                                             priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-automated-business-quotes",                                                          priority: 0.8, changefreq: "monthly" },
  { path: "/blog/best-automated-quoting-software-small-business",                                        priority: 0.8, changefreq: "monthly" },
  { path: "/blog/future-of-ai-automotive-repair-shop",                                                   priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-receptionist-cost-automotive-repair-shop",                                           priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-voice-receptionist-veterinary-clinics",                                              priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-voice-receptionist-veterinary-client-service",                                       priority: 0.8, changefreq: "monthly" },
  { path: "/blog/appointment-scheduling-ai",                                                             priority: 0.7, changefreq: "monthly" },
  { path: "/blog/live-human-call-jump-in",                                                               priority: 0.7, changefreq: "monthly" },
  { path: "/blog/the-anatomy-of-an-ai-phone-agent",                                                     priority: 0.7, changefreq: "monthly" },
  { path: "/blog/how-ai-phone-agents-handle-multiple-calls",                                             priority: 0.7, changefreq: "monthly" },
  { path: "/blog/stop-outbound-calls-spam-ai-phone-agents",                                              priority: 0.7, changefreq: "monthly" },
  { path: "/blog/agentic-ai-handling-calls-without-human-help",                                          priority: 0.7, changefreq: "monthly" },
  { path: "/blog/ai-phone-agents-ultimate-guide-scaling-business-calls",                                 priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-receptionists-vs-human-employees-business-growth",                                   priority: 0.7, changefreq: "monthly" },
  { path: "/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai",                         priority: 0.7, changefreq: "monthly" },
  { path: "/blog/types-of-ai-agents-and-how-to-choose",                                                  priority: 0.7, changefreq: "monthly" },
  { path: "/blog/how-voice-ai-powers-smarter-call-management-for-receptionists",                         priority: 0.7, changefreq: "monthly" },
  { path: "/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies",          priority: 0.7, changefreq: "monthly" },
  { path: "/blog/ai-agents-in-modern-customer-support",                                                  priority: 0.7, changefreq: "monthly" },
  { path: "/blog/ai-call-monitoring-quality-call-automation-platforms",                                  priority: 0.7, changefreq: "monthly" },
  { path: "/blog/callacy-ai-intelligent-phone-workflows",                                                priority: 0.7, changefreq: "monthly" },
  { path: "/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026",  priority: 0.7, changefreq: "monthly" },
  { path: "/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook",             priority: 0.7, changefreq: "monthly" },
  { path: "/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared",                      priority: 0.7, changefreq: "monthly" },
  { path: "/blog/complete-guide-ai-inbound-outbound-calling-system",                                    priority: 0.8, changefreq: "monthly" },
  { path: "/blog/why-outbound-calling-fails",                                                           priority: 0.8, changefreq: "monthly" },
  { path: "/blog/inbound-call-handling-strategies-better-customer-service",                             priority: 0.8, changefreq: "monthly" },
  { path: "/blog/inbound-calls-explained",                                                              priority: 0.8, changefreq: "monthly" },
  { path: "/blog/automate-plumbing-answering-service-emergency-calls",                                  priority: 0.8, changefreq: "monthly" },
  { path: "/blog/after-hours-lead-capture-system-plumbers",                                             priority: 0.8, changefreq: "monthly" },
  { path: "/blog/capture-emergency-plumbing-leads",                                                     priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-voice-agent-vet-after-hours-emergency-triage",                                      priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-receptionist-mistakes-confuse-callers",                                             priority: 0.8, changefreq: "monthly" },
  { path: "/blog/best-ai-receptionist-auto-locksmiths-vehicle-lockouts",                                priority: 0.8, changefreq: "monthly" },
  { path: "/blog/automated-vehicle-lockout-dispatch-ai",                                                priority: 0.8, changefreq: "monthly" },
  { path: "/blog/setup-24-7-after-hours-call-dispatching-locksmith",                                     priority: 0.8, changefreq: "monthly" },
  { path: "/blog/what-are-the-best-ai-voice-agents",                                                    priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/why-businesses-switching-ai-receptionists-2026",                                    priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/virtual-receptionist-cost",                                                         priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/ai-receptionist-financial-services",                                                priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/johnni-ai-alternatives-call-answering-service",                                      priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/cheapest-call-answering-service-small-business",                                     priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/answering-service-alternative-under-30-per-month",                                   priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/quote-followups-ai-australian-tradies",                                              priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/ai-job-management-for-aussie-tradies",                                               priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/ai-voice-agent-roofing-inbound-outbound-calls",                                      priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/why-ecommerce-customers-love-ai-receptionists",                                      priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/automate-hvac-booking-emergency-calls",                                             priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/ai-voice-agents-government-citizen-support",                                        priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/how-ai-voice-assistants-work-government-sector",                                    priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/hvac-technicians-scheduling-ai-booking",                                            priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/inbound-vs-outbound-ai-calling-small-business-guide",                               priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/automating-outbound-ai-call-workflows-lead-follow-up",                              priority: 0.8, changefreq: "monthly" },
  { path: "/blog/what-is-the-difference-between-an-ai-receptionist-and-a-chatbot",                     priority: 0.8, changefreq: "monthly" },
  { path: "/blog/signs-your-business-needs-ai-receptionist",                                           priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-receptionist-for-dentists",                                                        priority: 0.8, changefreq: "monthly" },
  { path: "/blog/ai-receptionist-plumbing-businesses-san-francisco",                                   priority: 0.8, changefreq: "monthly" },
  { path: "/au/blog/best-virtual-answering-services-small-businesses",                                  priority: 0.8, changefreq: "monthly" },
  { path: "/blog/how-to-choose-best-ai-voice-agent-business",                                          priority: 0.8, changefreq: "monthly" },

  // Legal (low priority, search engines still index)
  { path: "/privacy",                    priority: 0.3, changefreq: "yearly"  },
  { path: "/terms",                      priority: 0.3, changefreq: "yearly"  },
  { path: "/security",                   priority: 0.3, changefreq: "yearly"  },
  { path: "/gdpr",                       priority: 0.3, changefreq: "yearly"  },
  { path: "/cookies",                    priority: 0.3, changefreq: "yearly"  },
];
