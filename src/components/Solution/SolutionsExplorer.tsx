import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Phone,
  PhoneCall,
  Headphones,
  ArrowRightLeft,
  ScrollText,
  UserCheck,
  Mail,
  Calendar,
  Building2,
  Clock,
  Briefcase,
  Receipt,
  FileText,
  Languages,
  Workflow,
  Bot,
  MessageSquare,
  Database,
  Users,
  GraduationCap,
  BarChart3,
  Plug,
} from "lucide-react";
import { fadeInUp, staggerContainer } from "@/components/landing/animations";

type Solution = {
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Phone;
  // Path without the country prefix (e.g. "/solutions/ai-receptionist").
  path: string;
  gradient: string;
  features: string[];
};

const SOLUTIONS: Solution[] = [
  // ── Never Miss a Call ──
  { title: "AI Receptionist", subtitle: "Front Desk", description: "Every call answered and every caller greeted professionally, 24/7, so no enquiry ever goes unanswered.", icon: Workflow, path: "/solutions/ai-receptionist", gradient: "from-rose-500 to-pink-600", features: ["24/7 answering", "Greeting", "Routing"] },
  { title: "AI Phone Answering", subtitle: "24/7 Answering", description: "Calls answered instantly with a natural voice, day or night. No hold music, no missed calls, no voicemail.", icon: Phone, path: "/solutions/ai-phone-answering", gradient: "from-violet-500 to-purple-600", features: ["Instant pickup", "Natural voice", "No voicemail"] },
  { title: "AI Customer Support", subtitle: "Support", description: "Customer questions answered instantly across phone, chat, and SMS without hiring a full support team.", icon: Headphones, path: "/solutions/ai-customer-support", gradient: "from-blue-500 to-indigo-600", features: ["Phone & chat", "SMS", "Instant answers"] },
  { title: "Live Call Transfers", subtitle: "Smart Routing", description: "Important calls routed to the right person instantly, based on caller intent, so your team only handles what matters.", icon: ArrowRightLeft, path: "/solution/live-call-transfers", gradient: "from-cyan-500 to-sky-600", features: ["Intent routing", "Live handoff", "Context shared"] },
  { title: "Call Transcripts", subtitle: "Records", description: "Every call recorded and transcribed automatically. Search, review, and act on any conversation without taking a note.", icon: ScrollText, path: "/solution/call-transcripts", gradient: "from-slate-500 to-slate-700", features: ["Auto-transcribe", "Searchable", "Full history"] },

  // ── Win More Customers ──
  { title: "AI Outbound Calling", subtitle: "Outreach", description: "Follow up with leads, confirm appointments, and re-engage customers automatically, so your team does not have to.", icon: PhoneCall, path: "/solutions/ai-outbound-calling", gradient: "from-emerald-500 to-teal-600", features: ["Follow-ups", "Re-engagement", "Confirmations"] },
  { title: "AI Lead Qualification", subtitle: "Lead Scoring", description: "Every inbound lead scored and qualified automatically before it reaches your team, so you focus on ready buyers.", icon: UserCheck, path: "/solutions/ai-lead-qualification", gradient: "from-amber-500 to-orange-600", features: ["Scoring", "Qualification", "CRM sync"] },
  { title: "Automated Email", subtitle: "Follow-ups", description: "Follow-up emails sent automatically after every call, chat, or enquiry. Keep leads warm without lifting a finger.", icon: Mail, path: "/solution/automated-email", gradient: "from-fuchsia-500 to-pink-600", features: ["Auto-send", "Quotes", "Confirmations"] },

  // ── Book More Jobs ──
  { title: "AI Appointment Booking", subtitle: "Scheduling", description: "Appointments booked, rescheduled, and confirmed automatically via phone, chat, and SMS. Your calendar stays full.", icon: Calendar, path: "/solutions/ai-appointment-booking", gradient: "from-rose-500 to-orange-600", features: ["Booking", "Reschedule", "Reminders"] },
  { title: "AI Call Center", subtitle: "High Volume", description: "Handle high call volumes without hiring a team. AI answers, routes, and manages every call around the clock.", icon: Building2, path: "/solutions/ai-call-center", gradient: "from-indigo-500 to-violet-600", features: ["Unlimited calls", "Routing", "24/7"] },
  { title: "Smart Scheduling", subtitle: "Calendar", description: "Finds the best available time, books it, and sends reminders to reduce no-shows automatically.", icon: Clock, path: "/solution/smart-scheduling", gradient: "from-teal-500 to-cyan-600", features: ["Availability", "Auto-book", "Reminders"] },
  { title: "Jobs Manager", subtitle: "Job Tracking", description: "Track every job request from first call to completion, organised and moving without manual follow-up.", icon: Briefcase, path: "/solution/jobs-manager", gradient: "from-orange-500 to-amber-600", features: ["Tracking", "Updates", "Completion"] },
  { title: "Automated Invoicing", subtitle: "Billing", description: "Invoices generated and sent automatically after every completed job. Get paid faster without chasing.", icon: Receipt, path: "/solution/invoicing", gradient: "from-emerald-500 to-green-600", features: ["Auto-invoice", "Faster pay", "No chasing"] },
  { title: "Automated Quoting", subtitle: "Quotes", description: "Quotes sent to customers automatically based on their request, so you win jobs before competitors respond.", icon: FileText, path: "/solution/quoting", gradient: "from-sky-500 to-blue-600", features: ["Instant quotes", "Auto-send", "Win faster"] },
  { title: "Multilingual Support", subtitle: "Languages", description: "Serve customers in their own language across phone, chat, and SMS, so you never lose a customer to a language barrier.", icon: Languages, path: "/solution/multilingual-support", gradient: "from-violet-500 to-fuchsia-600", features: ["Multi-language", "Phone & chat", "Auto-detect"] },

  // ── Run Your Business ──
  { title: "AI Workflow Automation", subtitle: "Automation", description: "Repetitive front-office tasks handled end to end, from follow-ups to reminders, with zero extra admin.", icon: Workflow, path: "/solutions/ai-workflow-automation", gradient: "from-blue-500 to-cyan-600", features: ["No-code", "Follow-ups", "Reminders"] },
  { title: "AI Custom Agents", subtitle: "Custom AI", description: "AI agents trained on your business, services, and tone. A front desk that sounds exactly like your brand.", icon: Bot, path: "/solutions/ai-custom-agents", gradient: "from-purple-500 to-violet-600", features: ["Your tone", "Trained", "On-brand"] },
  { title: "AI Communication Platform", subtitle: "Omnichannel", description: "Phone, chat, SMS, and email managed from one platform. Every conversation handled and tracked in one place.", icon: MessageSquare, path: "/solutions/ai-communication-platform", gradient: "from-rose-500 to-pink-600", features: ["Phone & SMS", "Email & chat", "One inbox"] },
  { title: "AI CRM Platform", subtitle: "CRM", description: "An AI CRM that answers on the first ring, qualifies leads through natural conversation, and books appointments 24/7.", icon: Database, path: "/solutions/ai-crm-platform", gradient: "from-emerald-500 to-teal-600", features: ["Built-in CRM", "Qualify", "Book"] },
  { title: "Customer CRM", subtitle: "Contacts", description: "Every lead and customer automatically saved and organised, with full history across every channel.", icon: Users, path: "/solution/customer-crm", gradient: "from-amber-500 to-yellow-600", features: ["Auto-save", "Organised", "Full history"] },
  { title: "Train Your Agent", subtitle: "Training", description: "Teach your AI agent your services, FAQs, pricing, and tone, for a fully customised front desk.", icon: GraduationCap, path: "/solution/train-your-agent", gradient: "from-cyan-500 to-blue-600", features: ["FAQs", "Pricing", "Tone"] },
  { title: "Analytics Dashboard", subtitle: "Insights", description: "Every call, chat, booking, and lead in one dashboard. Track performance and make smarter decisions with real data.", icon: BarChart3, path: "/solution/analytics-dashboard", gradient: "from-indigo-500 to-blue-600", features: ["Calls & leads", "Trends", "Reports"] },
  { title: "API Integrations", subtitle: "Integrations", description: "Connect Callacy to the tools you already use, with seamless integrations for your CRM, calendar, and business apps.", icon: Plug, path: "/solution/api-integrations", gradient: "from-slate-500 to-zinc-700", features: ["CRM", "Calendar", "Simple API"] },
];

const SOLUTION_CATEGORIES = [
  { title: "Never Miss a Call", names: ["AI Receptionist", "AI Phone Answering", "AI Customer Support", "Live Call Transfers", "Call Transcripts"] },
  { title: "Win More Customers", names: ["AI Outbound Calling", "AI Lead Qualification", "Automated Email"] },
  { title: "Book More Jobs", names: ["AI Appointment Booking", "AI Call Center", "Smart Scheduling", "Jobs Manager", "Automated Invoicing", "Automated Quoting", "Multilingual Support"] },
  { title: "Run Your Business", names: ["AI Workflow Automation", "AI Custom Agents", "AI Communication Platform", "AI CRM Platform", "Customer CRM", "Train Your Agent", "Analytics Dashboard", "API Integrations"] },
];

// Toggle-filtered grid of solution cards, shared by the AU (/au) and US ("") index pages.
export default function SolutionsExplorer({ prefix = "" }: { prefix?: string }) {
  const [activeCategory, setActiveCategory] = useState<string>("View All");

  const visible =
    activeCategory === "View All"
      ? SOLUTIONS
      : SOLUTIONS.filter((s) =>
          SOLUTION_CATEGORIES.find((c) => c.title === activeCategory)?.names.includes(s.title)
        );

  return (
    <>
      {/* Category toggles — "View All" is the default */}
      <div className="mb-12 flex flex-wrap justify-center gap-3">
        {["View All", ...SOLUTION_CATEGORIES.map((c) => c.title)].map((label) => {
          const active = activeCategory === label;
          return (
            <button
              key={label}
              onClick={() => setActiveCategory(label)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                active
                  ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white border-transparent shadow-lg shadow-violet-500/20"
                  : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-violet-400"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeCategory}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {visible.map((solution) => {
          const Icon = solution.icon;
          return (
            <motion.div
              key={solution.title}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Link href={`${prefix}${solution.path}`} className="block h-full">
                <div className="h-full relative group cursor-pointer">
                  <div
                    className={`absolute -inset-2 bg-gradient-to-r ${solution.gradient} rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  />

                  <div className="h-full relative rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-black overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                    <div className={`h-2 w-full bg-gradient-to-r ${solution.gradient}`} />

                    <div className="p-8">
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${solution.gradient} text-white`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                            {solution.title}
                          </h3>
                          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            {solution.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                        {solution.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {solution.features.map((feature, fIndex) => (
                          <span
                            key={fIndex}
                            className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/5"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </>
  );
}
