import { ReactNode, useEffect, useState } from "react";
import { Bell, Calendar, Check, ChevronRight, Phone, Sparkles, UserCheck } from "lucide-react";

interface WorkflowStep {
  id: number;
  label: string;
  sublabel: string;
  icon: ReactNode;
  color: string;
  details: {
    title: string;
    description: string;
    badge: string;
    demoContent: ReactNode;
  };
}

const steps: WorkflowStep[] = [
  {
    id: 0,
    label: "Customer Calls",
    sublabel: "Ring 1 Answer",
    color: "bg-red-500 text-white shadow-red-500/25",
    icon: <Phone className="w-5 h-5" />,
    details: {
      title: "Inbound Call Detection",
      description: "Callacy intercepts and answers your incoming phone lines on the first ring, ensuring 100% answer rates 24/7.",
      badge: "Ring 1 Answered",
      demoContent: (
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-left font-mono text-xs text-gray-300 space-y-2">
          <div className="flex items-center justify-between text-[10px] text-red-500">
            <span className="flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
              LIVE INBOUND
            </span>
            <span>0:02s</span>
          </div>
          <div className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Caller ID:</div>
          <div className="text-white font-bold text-sm">+1 (555) 382-9102</div>
          <div className="bg-red-950/30 p-2.5 rounded border border-red-900/30 text-[11px] text-red-200">
            "Connecting to Callacy Conversational Host..."
          </div>
        </div>
      ),
    },
  },
  {
    id: 1,
    label: "Callacy AI Answers",
    sublabel: "Natural Speech",
    color: "bg-amber-500 text-white shadow-amber-500/25",
    icon: <Sparkles className="w-5 h-5" />,
    details: {
      title: "Instant Voice Response",
      description: "A friendly, custom-branded AI voice greets the caller naturally, answering questions about pricing, services, and availability.",
      badge: "0.2s Latency Voice",
      demoContent: (
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-left space-y-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-amber-500">
            <span className="font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3 animate-spin" /> SYNTHESIZER ACTIVE
            </span>
            <span className="text-gray-500">English (US)</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="text-gray-400">
              <span className="text-[10px] font-mono text-gray-500 block uppercase font-bold">Callacy AI Receptionist</span>
              "Thanks for calling Summit HVAC. Yes, we can certainly help get your heater serviced today. What seems to be the issue?"
            </div>
            <div className="flex items-center gap-1 h-6 bg-gray-900/50 rounded px-2">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-amber-500 rounded-full animate-pulse"
                  style={{
                    height: `${[30, 70, 40, 80, 50, 90, 35, 65, 45, 85, 20, 50][i]}%`,
                    animationDelay: `${i * 0.08}s`,
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  },
  {
    id: 2,
    label: "Qualifies Lead",
    sublabel: "Extracts Intent",
    color: "bg-blue-500 text-white shadow-blue-500/25",
    icon: <UserCheck className="w-5 h-5" />,
    details: {
      title: "Intelligent Qualification",
      description: "The AI dynamically screens callers based on your custom playbook, extracting service types, urgent issues, names, and contact details.",
      badge: "Qualified Lead Card",
      demoContent: (
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-left space-y-2 text-xs">
          <div className="text-blue-400 text-[10px] font-mono uppercase font-bold tracking-wider flex items-center gap-1">
            <UserCheck className="w-3 h-3" /> Structured Extraction
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between border-b border-gray-900 pb-1">
              <span className="text-gray-500">Lead Urgency</span>
              <span className="text-red-400 font-bold bg-red-950/50 px-1.5 py-0.5 rounded text-[10px]">🚨 High (Active Leak)</span>
            </div>
            <div className="flex justify-between border-b border-gray-900 pb-1">
              <span className="text-gray-500">Service Category</span>
              <span className="text-white">Water Heater Emergency</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Caller Name</span>
              <span className="text-white">David Miller</span>
            </div>
          </div>
        </div>
      ),
    },
  },
  {
    id: 3,
    label: "Books Appointment",
    sublabel: "Calendar Sync",
    color: "bg-emerald-500 text-white shadow-emerald-500/25",
    icon: <Calendar className="w-5 h-5" />,
    details: {
      title: "Direct Calendar Booking",
      description: "Callacy cross-references your real-time availability and books appointments directly into Google Calendar, Jobber, or ServiceTitan.",
      badge: "Calendar Secured",
      demoContent: (
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-left space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-emerald-500">
            <span className="font-bold flex items-center gap-1">
              <Check className="w-3 h-3" /> API OUTBOUND SYNCED
            </span>
            <span className="text-gray-500">Jobber API</span>
          </div>
          <div className="bg-emerald-950/20 border border-emerald-900/30 p-2.5 rounded-lg text-xs">
            <div className="font-bold text-white text-xs">Confirmed Slot Reservation</div>
            <div className="text-[11px] text-emerald-400 mt-1">Today, Oct 14 at 2:00 PM</div>
            <div className="text-[10px] text-gray-400 mt-1">Assigned Tech: Apex Team Unit 3</div>
          </div>
        </div>
      ),
    },
  },
  {
    id: 4,
    label: "Sends Summary",
    sublabel: "Instant Dispatch",
    color: "bg-purple-500 text-white shadow-purple-500/25",
    icon: <Bell className="w-5 h-5" />,
    details: {
      title: "Instant Multi-channel Alerts",
      description: "Receive full conversational transcripts, action-item summaries, and customer contact data instantly via SMS, email, Slack, or webhook.",
      badge: "SMS / CRM Dispatched",
      demoContent: (
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-left space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-purple-400">
            <span className="font-bold">NOTIFICATION SENT</span>
            <span className="text-gray-500">0.5s ago</span>
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="bg-purple-950/20 border border-purple-900/30 p-2.5 rounded-lg text-[11px] text-purple-200">
              <span className="font-bold text-white block text-xs">SMS Dispatch Alert:</span>
              "Apex Plumbing Alert: David Miller scheduled for water heater leak repair at 2:00 PM. Client says basement is flooding."
            </div>
          </div>
        </div>
      ),
    },
  },
];

export default function AnimatedWorkflowGraphic() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Auto-rotation of the workflow steps
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div
      id="animated-workflow-graphic-root"
      className="relative mx-auto mt-16 w-full max-w-5xl overflow-hidden rounded-3xl border border-gray-200/60 bg-gray-50/50 p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.05),transparent_70%)]"></div>

      {/* Grid of Steps (Horizontal on Desktop, Stacked on Mobile) */}
      <div className="relative z-10 grid grid-cols-2 gap-3 md:grid-cols-5 sm:gap-4">
        {steps.map((step, idx) => {
          const isActive = activeStep === step.id;
          return (
            <button
              key={step.id}
              id={`workflow-trigger-${step.id}`}
              onClick={() => setActiveStep(step.id)}
              className={`relative flex h-[120px] cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 sm:h-[140px] sm:p-5 ${
                isActive
                  ? "scale-[1.03] border-gray-300 bg-white shadow-md ring-1 ring-gray-100 dark:border-gray-700 dark:bg-black dark:ring-gray-800"
                  : "border-gray-200 bg-white/40 hover:border-gray-300 hover:bg-white/80 hover:shadow-sm dark:border-gray-800 dark:bg-black/40 dark:hover:bg-black/70"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                    isActive ? step.color : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                  }`}
                >
                  {step.icon}
                </div>
                {idx < 4 && (
                  <ChevronRight className="absolute -right-3 top-1/2 z-20 hidden h-4 w-4 -translate-y-1/2 rounded-full border border-gray-200 bg-gray-50 p-0.5 text-gray-300 dark:border-gray-700 dark:bg-gray-950 md:block" />
                )}
              </div>

              <div className="mt-4">
                <div
                  className={`text-xs font-bold tracking-tight transition-colors duration-200 dark:text-gray-200 sm:text-sm ${
                    isActive ? "text-gray-900 dark:text-white" : "text-gray-700"
                  }`}
                >
                  {step.label}
                </div>
                <div className="mt-0.5 text-[10px] font-medium text-gray-400 sm:text-xs">{step.sublabel}</div>
              </div>

              {/* Glowing bar below active step */}
              {isActive && <div className="absolute bottom-0 left-4 right-4 h-1 rounded-t-full bg-red-700"></div>}
            </button>
          );
        })}
      </div>

      {/* Connective background line with running dot (Desktop only) */}
      <div className="relative my-8 hidden h-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800 md:block">
        <div
          className="absolute h-full rounded-full bg-gradient-to-r from-red-500 via-amber-500 to-purple-500 transition-all duration-500"
          style={{ width: `${((activeStep + 1) / 5) * 100}%` }}
        ></div>
        {/* Run-through pulsing dot */}
        <div
          className="absolute bottom-0 top-0 w-12 rounded-full bg-white/30 blur-sm transition-all duration-500 animate-pulse"
          style={{ left: `${(activeStep / 4) * 85}%` }}
        ></div>
      </div>

      {/* Active Step Details Panel */}
      <div className="relative mt-8 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-gray-200/50 bg-white p-6 text-left shadow-sm dark:border-gray-800 dark:bg-black md:mt-4 md:grid-cols-12 sm:p-8">
        <div className="absolute bottom-0 left-0 top-0 w-1.5 bg-red-700"></div>

        <div className="space-y-4 md:col-span-7">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-red-100 bg-red-50 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
              Step {activeStep + 1} of 5
            </span>
            <span className="text-[10px] font-mono font-medium uppercase text-gray-400">
              {steps[activeStep].details.badge}
            </span>
          </div>

          <h3 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl">
            {steps[activeStep].details.title}
          </h3>

          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:text-base">
            {steps[activeStep].details.description}
          </p>
        </div>

        {/* Live Interactive simulator snippet container */}
        <div className="relative w-full md:col-span-5">{steps[activeStep].details.demoContent}</div>
      </div>

      {/* Workflow Navigation controls footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200/40 pt-4 text-xs font-mono text-gray-500 dark:border-gray-800">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          Auto-play active (hover to pause)
        </span>
        <div className="flex items-center gap-2">
          {steps.map((step) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeStep === step.id ? "w-6 bg-red-700" : "w-2.5 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700"
              }`}
              title={`Go to step ${step.id + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}
