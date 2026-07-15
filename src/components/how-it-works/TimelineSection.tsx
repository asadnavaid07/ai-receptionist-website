import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bell, Calendar, Phone, Sparkles } from "lucide-react";
import { timelineSteps } from "./data";

const icons = { Phone, Sparkles, Calendar, Bell };

function renderIllustration(type: string) {
  switch (type) {
    case "connect":
      return (
        <svg className="mx-auto h-full max-h-[220px] w-full text-red-700" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gradient-connect-centered" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e11d48" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#fda4af" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect x="115" y="20" width="70" height="140" rx="14" fill="#1f2937" stroke="#374151" strokeWidth="2.5" />
          <rect x="123" y="30" width="54" height="100" rx="6" fill="#111827" />
          <circle cx="150" cy="145" r="4" fill="#4b5563" />
          <path d="M40 85 H115" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M185 85 H260" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="40" cy="85" r="8" fill="none" stroke="#e11d48" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: "3s" }} />
          <circle cx="40" cy="85" r="5" fill="#e11d48" />
          <circle cx="260" cy="85" r="5" fill="#e11d48" />
          <path d="M40 85 Q150 160 260 85" stroke="url(#gradient-connect-centered)" strokeWidth="3" className="animate-pulse" />
          <circle cx="150" cy="122" r="4" fill="#e11d48" />
        </svg>
      );
    case "voice":
      return (
        <svg className="mx-auto h-full max-h-[220px] w-full text-red-700" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="voice-glow-centered" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e11d48" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="100" r="50" fill="url(#voice-glow-centered)" />
          <circle cx="150" cy="100" r="30" fill="#111827" stroke="#e11d48" strokeWidth="2" />
          <path d="M142 100 C142 92, 158 92, 158 100" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
          <circle cx="143" cy="100" r="1.5" fill="#fff" />
          <circle cx="157" cy="100" r="1.5" fill="#fff" />
          <path d="M80 100 H105" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
          <path d="M195 100 H220" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
          <path d="M92 85 V115" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
          <path d="M208 85 V115" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
          <path d="M105 70 V130" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
          <path d="M195 70 V130" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "qualify":
      return (
        <svg className="mx-auto h-full max-h-[220px] w-full" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="80" y="30" width="140" height="110" rx="10" fill="#ffffff" stroke="#e5e7eb" strokeWidth="2" />
          <rect x="80" y="30" width="140" height="25" rx="10" fill="#f3f4f6" />
          <line x1="80" y1="55" x2="220" y2="55" stroke="#e5e7eb" strokeWidth="2" />
          <rect x="138" y="80" width="22" height="22" rx="5" fill="#e11d48" />
          <text x="149" y="94" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">15</text>
          <rect x="110" y="120" width="120" height="50" rx="8" fill="#111827" />
          <circle cx="125" cy="135" r="4" fill="#10b981" />
          <rect x="135" y="133" width="60" height="4" rx="2" fill="#374151" />
          <circle cx="125" cy="151" r="4" fill="#10b981" />
          <rect x="135" y="149" width="45" height="4" rx="2" fill="#374151" />
        </svg>
      );
    case "updates":
      return (
        <svg className="mx-auto h-full max-h-[220px] w-full text-red-700" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="shadow-updates-centered" x="0" y="0" width="100%" height="100%">
              <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#000000" floodOpacity="0.1" />
            </filter>
          </defs>
          <rect x="70" y="30" width="160" height="100" rx="8" fill="#111827" stroke="#374151" strokeWidth="1.5" />
          <rect x="70" y="30" width="160" height="18" rx="8" fill="#1f2937" />
          <circle cx="80" cy="39" r="2.5" fill="#e11d48" />
          <circle cx="88" cy="39" r="2.5" fill="#4b5563" />
          <rect x="85" y="65" width="130" height="14" rx="3" fill="#1f2937" />
          <rect x="93" y="70" width="80" height="4" rx="2" fill="#e11d48" />
          <rect x="85" y="90" width="130" height="14" rx="3" fill="#1f2937" />
          <rect x="93" y="95" width="100" height="4" rx="2" fill="#4b5563" />
          <g filter="url(#shadow-updates-centered)">
            <rect x="175" y="70" width="75" height="90" rx="10" fill="#ffffff" stroke="#e5e7eb" strokeWidth="1.5" />
            <rect x="180" y="75" width="65" height="80" rx="8" fill="#f9fafb" />
            <rect x="184" y="90" width="57" height="32" rx="4" fill="#ffffff" stroke="#ffe4e6" strokeWidth="1" />
            <circle cx="190" cy="98" r="3" fill="#e11d48" />
            <rect x="196" y="96" width="35" height="3" rx="1.5" fill="#e11d48" />
            <rect x="188" y="106" width="48" height="2.5" rx="1.25" fill="#9ca3af" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}

export default function TimelineSection() {
  const [expandedStep, setExpandedStep] = useState<number | null>(1);
  const stepRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Sync the active step icon color with the card currently in view while scrolling.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const id = Number((visible.target as HTMLElement).dataset.stepId);
          if (!Number.isNaN(id)) setExpandedStep(id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    const nodes = Object.values(stepRefs.current).filter(Boolean) as HTMLDivElement[];
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="relative overflow-hidden bg-white px-4 py-24 dark:bg-black sm:py-32">
      {/* Absolute background accent */}
      <div className="absolute bottom-0 left-1/2 top-0 w-0.5 -translate-x-1/2 bg-gray-100 dark:bg-gray-900"></div>

      <div className="relative mx-auto max-w-4xl">
        {/* Section Heading */}
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-red-50 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-widest text-red-700 dark:bg-red-950/30 dark:text-red-400">
            Interactive Roadmap
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            How Callacy Automates Your Front Desk
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">
            Follow our single-column conversational sequence to see how we capture, schedule, and sync customer calls seamlessly on autopilot.
          </p>
        </div>

        {/* Center-Aligned Single-Column Storytelling Timeline */}
        <div className="relative space-y-16">
          {timelineSteps.map((step) => {
            const isExpanded = expandedStep === step.id;
            const Icon = icons[step.icon as keyof typeof icons];

            return (
              <div
                key={step.id}
                id={`timeline-step-${step.id}`}
                data-step-id={step.id}
                ref={(node) => {
                  stepRefs.current[step.id] = node;
                }}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Visual Connector Dot & Step Ring */}
                <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-4">
                  <button
                    onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                    className={`flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl border-2 transition-all duration-300 ${
                      isExpanded
                        ? "scale-110 border-red-700 bg-red-700 text-white shadow-lg shadow-red-700/25"
                        : "border-gray-200 bg-white text-gray-400 shadow-sm hover:border-gray-400 hover:text-gray-600 dark:border-gray-800 dark:bg-gray-950"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </button>

                  {/* Floating badge for step count */}
                  <div className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-gray-950 text-[10px] font-mono font-bold text-white shadow dark:border-black">
                    {step.id}
                  </div>
                </div>

                {/* Card Container centered with single-column flow */}
                <div className="relative z-10 mt-10 w-full max-w-xl overflow-hidden rounded-3xl border border-gray-200/60 bg-white p-6 text-center transition-all duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-950 sm:p-8">
                  {/* Subtle top decoration indicator */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-red-700 to-transparent opacity-40"></div>

                  <h3 className="mb-3 mt-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mx-auto max-w-md text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:text-base">
                    {step.description}
                  </p>

                  {/* Vector Illustration centered below text inside the step */}
                  <div className="relative mt-6 overflow-hidden rounded-2xl border-t border-gray-100 bg-gray-50/50 p-4 pt-4 dark:border-gray-800 dark:bg-gray-900/40">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(225,29,72,0.05),transparent_70%)]"></div>
                    {renderIllustration(step.illustrationType)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Informative Step Roadmap Summary Note */}
        <div className="mx-auto mt-20 max-w-md rounded-2xl border border-gray-100 bg-gray-50 p-6 text-center dark:border-gray-800 dark:bg-gray-950">
          <p className="text-xs leading-relaxed text-gray-500">
            Callacy automates checking available calendar gaps, validating credentials, and alerting your phone carrier instantly with high speed execution.
          </p>
          <div className="mt-4 flex items-center justify-center gap-1 text-xs font-bold text-red-700 dark:text-red-400">
            <span>Ready to set up your workflow?</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </section>
  );
}
