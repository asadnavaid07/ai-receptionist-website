import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  ArrowRight,
  Check,
  X,
  Sparkles,
  DollarSign,
  Send,
  MessageSquare,
  CheckCircle,
  Bot,
  Calendar,
  GitMerge,
  FileText,
  Clock,
  Volume2
} from "lucide-react";
import type { SimulatorPricing } from "../data/landingData";

// Pre-defined customer simulation dialogue scripts
interface DialogueTurn {
  sender: "caller" | "callacy" | "system";
  text: string;
  delayMs: number;
}

interface SimulationScenario {
  id: string;
  label: string;
  description: string;
  initialQuery: string;
  dialogue: DialogueTurn[];
  summary: {
    intent: string;
    outcome: string;
    crmStatus: string;
    duration: string;
  };
}

const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: "booking",
    label: "📅 Book an Appointment",
    description: "New client wants to schedule a consultation.",
    initialQuery: "Hi, I'd like to book an initial design consultation with someone this week.",
    dialogue: [
      { sender: "caller", text: "Hi, I'd like to book an initial design consultation with someone this week.", delayMs: 100 },
      { sender: "callacy", text: "I can absolutely help you with that! Our design consultations take about 30 minutes. Let me check the schedule for this week... I have openings this Thursday at 10:00 AM or Friday at 2:00 PM. Would either of those work for you?", delayMs: 1200 },
      { sender: "caller", text: "Friday at 2:00 PM works perfectly for me.", delayMs: 800 },
      { sender: "callacy", text: "Fantastic! I've provisionally reserved Friday at 2:00 PM for you. May I please have your full name and the best email address to send the calendar invitation?", delayMs: 1100 },
      { sender: "caller", text: "Yes, it's Sarah Jenkins, email is sarah.j@example.com.", delayMs: 900 },
      { sender: "callacy", text: "Got it, Sarah. I have successfully confirmed your consultation for Friday, July 24th at 2:00 PM. A calendar invite has been sent to sarah.j@example.com. Is there anything else I can assist you with today?", delayMs: 1300 },
      { sender: "caller", text: "No, that's all. Thank you so much!", delayMs: 700 },
      { sender: "system", text: "✔ Appointment successfully booked in Google Calendar & synced to HubSpot CRM.", delayMs: 500 }
    ],
    summary: {
      intent: "Consultation Scheduling",
      outcome: "Appointment confirmed for Sarah Jenkins (Friday 2:00 PM)",
      crmStatus: "Lead Status: Contacted | Appointment Created",
      duration: "1 min 12 sec"
    }
  },
  {
    id: "faq",
    label: "❓ Common Business FAQ",
    description: "Caller asking about location and parking.",
    initialQuery: "Do you have customer parking, or do I need to park on the street?",
    dialogue: [
      { sender: "caller", text: "Do you have customer parking, or do I need to park on the street?", delayMs: 100 },
      { sender: "callacy", text: "Great question! We offer free dedicated customer parking directly behind our building. The entrance to the lot is off 4th Avenue. You can park in any spot marked with a red 'Visitor' sign.", delayMs: 1000 },
      { sender: "caller", text: "Excellent, and are you guys open until 6 PM today?", delayMs: 800 },
      { sender: "callacy", text: "Yes, we are! Our regular hours are Monday through Friday, 8:00 AM to 6:00 PM, and Saturdays from 9:00 AM to 2:00 PM.", delayMs: 900 },
      { sender: "caller", text: "Perfect, thanks for the help!", delayMs: 600 },
      { sender: "callacy", text: "You're very welcome! Let us know if you need anything else. Have a wonderful rest of your day!", delayMs: 1000 },
      { sender: "system", text: "✔ Call resolved autonomously. 0 receptionist minutes used.", delayMs: 400 }
    ],
    summary: {
      intent: "Parking & Hours Inquiry",
      outcome: "Resolved FAQ queries on visitor parking and office hours",
      crmStatus: "Lead Status: Unchanged | FAQ Logged",
      duration: "42 sec"
    }
  },
  {
    id: "urgent",
    label: "🚨 Urgent Transfer Rule",
    description: "Existing partner calling about a server emergency.",
    initialQuery: "Hey, this is David from Apex. Our client database is down and it's a massive emergency, I need an engineer.",
    dialogue: [
      { sender: "caller", text: "Hey, this is David from Apex. Our client database is down and it's a massive emergency, I need an engineer.", delayMs: 100 },
      { sender: "callacy", text: "I understand completely, David, that sounds critical. Our smart routing is alerting the emergency response team right now. Let me immediately patch you through to our on-call systems engineer, Marcus. Please hold for just a moment while I initiate the transfer.", delayMs: 1300 },
      { sender: "system", text: "⚡ Activating Urgent Transfer Policy: Routing to Marcus (Cell: +1 555-0192)", delayMs: 600 },
      { sender: "callacy", text: "Connecting now... Marcus is on the line. Have a safe resolution!", delayMs: 1000 }
    ],
    summary: {
      intent: "Database Emergency Support",
      outcome: "Emergency Live Call Transferred to Marcus (Systems Engineer)",
      crmStatus: "Ticket Created: #4901 | Priority: Urgent",
      duration: "34 sec"
    }
  }
];

interface InteractiveSimulatorProps {
  /** Competitor display name, e.g. "Ruby Receptionists". */
  competitorName: string;
  /** Competitor pricing model driving the left-hand cost comparison. */
  pricing: SimulatorPricing;
}

export default function InteractiveSimulator({ competitorName, pricing }: InteractiveSimulatorProps) {
  // Calculator State
  const [callVolume, setCallVolume] = useState<number>(350);

  // Simulation Sandbox State
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("booking");
  const [simActive, setSimActive] = useState<boolean>(false);
  const [visibleTurns, setVisibleTurns] = useState<DialogueTurn[]>([]);
  const [currentTurnIdx, setCurrentTurnIdx] = useState<number>(0);
  const [audioWave, setAudioWave] = useState<boolean>(false);

  const scenario = SIMULATION_SCENARIOS.find(s => s.id === selectedScenarioId) || SIMULATION_SCENARIOS[0];

  // Calculate competitor pricing from the per-slug pricing model
  const rubyMins = callVolume * pricing.avgCallMinutes;
  const matchedBand = pricing.bands.find((b) => rubyMins <= b.maxMinutes);
  const rubyCost = Math.round(
    matchedBand
      ? matchedBand.cost
      : pricing.overage.baseCost + (rubyMins - pricing.overage.fromMinutes) * pricing.overage.perMinute
  );

  // Callacy standard Tier Pricing
  const callacyCost = Math.round(
    callVolume <= 100 ? 49 :
    callVolume <= 500 ? 49 + ((callVolume - 100) * 0.25) : // $49 + scaling up to $149
    callVolume <= 1500 ? 149 + ((callVolume - 500) * 0.15) : // $149 + scaling up to $299
    299 + ((callVolume - 1500) * 0.13) // scaling up to $499
  );

  const monthlySavings = rubyCost - callacyCost;
  const yearlySavings = monthlySavings * 12;

  // Run the dialogue simulator
  const handleStartSimulation = () => {
    if (simActive) return;
    setSimActive(true);
    setAudioWave(true);
    setVisibleTurns([]);
    setCurrentTurnIdx(0);

    let idx = 0;
    const dialogue = scenario.dialogue;

    const playNextTurn = () => {
      if (idx < dialogue.length) {
        const turn = dialogue[idx];
        setTimeout(() => {
          setVisibleTurns(prev => [...prev, turn]);
          setCurrentTurnIdx(idx);

          // Toggle audio animation when Callacy is speaking
          if (turn.sender === "callacy") {
            setAudioWave(true);
          } else {
            setAudioWave(false);
          }

          idx++;
          playNextTurn();
        }, idx === 0 ? 300 : dialogue[idx - 1].delayMs + 1000);
      } else {
        setTimeout(() => {
          setAudioWave(false);
        }, 1000);
      }
    };

    playNextTurn();
  };

  const resetSimulation = () => {
    setSimActive(false);
    setVisibleTurns([]);
    setCurrentTurnIdx(0);
    setAudioWave(false);
  };

  const selectNewScenario = (id: string) => {
    setSelectedScenarioId(id);
    resetSimulation();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-12 items-start" id="comparison-widget">

      {/* LEFT COLUMN: Cost & ROI Calculator */}
      <div className="lg:col-span-5 bg-white dark:bg-gray-950 border border-slate-100 dark:border-gray-800 p-6 lg:p-8 rounded-2xl shadow-xl shadow-slate-100/70 dark:shadow-none relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-red-500"></div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-full">
            Dynamic ROI Calculator
          </span>
          <div className="flex items-center text-amber-500 dark:text-amber-400 text-xs font-medium bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 mr-1" /> Compare Live
          </div>
        </div>

        <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white tracking-tight mb-2">
          Calculate Your Instant Savings
        </h3>
        <p className="text-slate-500 dark:text-gray-400 text-sm mb-6">
          {competitorName} charges by cumulative billed minutes. Callacy's cloud AI scales instantly with call quantity. Drag the slider to compare.
        </p>

        {/* Slider Input */}
        <div className="mb-8">
          <div className="flex justify-between items-end mb-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-gray-300">Estimated Monthly Calls</label>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              {callVolume} <span className="text-xs font-normal text-slate-500 dark:text-gray-400">calls/mo</span>
            </span>
          </div>
          <input
            type="range"
            min="20"
            max="1500"
            step="10"
            value={callVolume}
            onChange={(e) => {
              setCallVolume(parseInt(e.target.value));
              resetSimulation();
            }}
            className="w-full h-2.5 bg-slate-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
          <div className="flex justify-between text-[11px] text-slate-400 dark:text-gray-500 font-medium mt-1">
            <span>20 calls</span>
            <span>250 calls</span>
            <span>500 calls</span>
            <span>1,000 calls</span>
            <span>1,500+ calls</span>
          </div>
        </div>

        {/* Comparison Result Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-slate-50/70 dark:bg-gray-900 border border-slate-100 dark:border-gray-800 rounded-xl relative">
            <span className="text-xs font-bold text-slate-400 dark:text-gray-500 block mb-1">{competitorName}</span>
            <div className="text-xl font-bold text-slate-700 dark:text-gray-200 font-mono flex items-center">
              <DollarSign className="w-4 h-4 text-slate-400 dark:text-gray-500" />
              {rubyCost.toLocaleString()}/mo
            </div>
            <span className="text-[10px] text-slate-400 dark:text-gray-500 block mt-1">
              Based on ~{Math.round(rubyMins)} receptionist mins
            </span>
            <X className="w-4 h-4 text-rose-500 absolute top-3 right-3" />
          </div>

          <div className="p-4 bg-red-50/40 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-xl relative">
            <span className="text-xs font-bold text-red-700 dark:text-red-400 block mb-1">Callacy AI</span>
            <div className="text-xl font-bold text-red-600 dark:text-red-400 font-mono flex items-center">
              <DollarSign className="w-4 h-4 text-red-500" />
              {callacyCost.toLocaleString()}/mo
            </div>
            <span className="text-[10px] text-red-600/70 dark:text-red-400/70 block mt-1">
              Includes 24/7 coverage & features
            </span>
            <Check className="w-4 h-4 text-red-500 absolute top-3 right-3" />
          </div>
        </div>

        {/* Savings Alert Banner */}
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-100/80 dark:border-red-900/40 p-5 rounded-xl mb-6">
          <div className="flex items-start gap-3">
            <div className="bg-red-500 text-white p-2 rounded-lg mt-0.5">
              <TrendingUpIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wider block">
                Total Annual Value
              </span>
              <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight font-display my-0.5">
                Save ${yearlySavings.toLocaleString()} / year
              </div>
              <p className="text-red-800 dark:text-red-300 text-xs font-medium leading-relaxed">
                That's a <span className="font-bold underline">{Math.round((monthlySavings / rubyCost) * 100)}% budget reduction</span> you can reinvest into marketing or product development.
              </p>
            </div>
          </div>
        </div>

        {/* Quick CTA inside Calculator */}
        <div className="flex flex-col gap-2.5">
          <a
            href="https://app.callacy.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-gray-200 dark:text-black text-white font-semibold py-3 px-4 rounded-xl text-center text-sm shadow-md transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Claim Your Free Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <span className="text-[11px] text-slate-400 dark:text-gray-500 text-center block">
            No setup fees • Switch your forwarding in under 5 minutes
          </span>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Smartphone Call Simulator */}
      <div className="lg:col-span-7 bg-slate-50 dark:bg-gray-950 border border-slate-100 dark:border-gray-800 p-6 lg:p-8 rounded-3xl shadow-inner dark:shadow-none relative">
        <div className="max-w-md mx-auto">

          {/* Scenario Selector Header */}
          <div className="mb-6">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-gray-500 block mb-2.5">
              Select Business Calling Use Case
            </label>
            <div className="flex flex-wrap gap-2">
              {SIMULATION_SCENARIOS.map((scen) => (
                <button
                  key={scen.id}
                  onClick={() => selectNewScenario(scen.id)}
                  disabled={simActive}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all duration-200 ${
                    selectedScenarioId === scen.id
                      ? "bg-white dark:bg-black border-slate-200 dark:border-gray-700 text-red-600 dark:text-red-400 shadow-sm"
                      : "bg-slate-100 hover:bg-slate-200 dark:bg-gray-900 dark:hover:bg-gray-800 border-transparent text-slate-600 dark:text-gray-400"
                  } disabled:opacity-50`}
                >
                  {scen.label}
                </button>
              ))}
            </div>
            <p className="text-slate-500 dark:text-gray-400 text-xs mt-2.5 leading-relaxed italic">
              {scenario.description}
            </p>
          </div>

          {/* Smartphone Container Mock */}
          <div className="bg-slate-950 rounded-[2.5rem] border-8 border-slate-800 shadow-2xl overflow-hidden relative flex flex-col h-[480px]">
            {/* Top Speaker / Camera Notch */}
            <div className="absolute top-0 inset-x-0 h-6 bg-slate-950 flex justify-center items-center z-20">
              <div className="w-20 h-4 bg-slate-900 rounded-full flex items-center justify-center gap-1.5 px-3">
                <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
                <div className="w-8 h-1 bg-slate-800 rounded-full"></div>
              </div>
            </div>

            {/* Simulated Live Callacy Screen Header */}
            <div className="bg-slate-900 border-b border-slate-800 pt-8 pb-3.5 px-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/30">
                    <Bot className="w-5 h-5 text-red-400" />
                  </div>
                  {audioWave && (
                    <span className="absolute top-0 right-0 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
                    Callacy AI Assistant
                  </h4>
                  <span className="text-[10px] text-red-400 font-mono tracking-wider flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                    {audioWave ? "SPEAKING LIVE" : "ACTIVE / LISTENING"}
                  </span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-full text-[10px] text-slate-300 font-semibold font-mono">
                <Volume2 className={`w-3 h-3 ${audioWave ? "text-red-400 animate-bounce" : "text-slate-400"}`} />
                0s Wait
              </div>
            </div>

            {/* Chat Conversation Body */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 bg-slate-900/90 custom-scrollbar scroll-smooth">
              {visibleTurns.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 my-auto">
                  <div className="w-14 h-14 rounded-full bg-slate-800/60 flex items-center justify-center text-slate-500 mb-3 animate-pulse">
                    <Phone className="w-6 h-6 text-slate-400" />
                  </div>
                  <h5 className="text-white text-sm font-bold mb-1">Simulate An Answering Scenario</h5>
                  <p className="text-xs text-slate-400 max-w-[260px] leading-relaxed">
                    Click the trigger button below to simulate exactly how our conversational AI fields this incoming customer call.
                  </p>
                </div>
              ) : (
                visibleTurns.map((turn, tIdx) => {
                  if (turn.sender === "system") {
                    return (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={tIdx}
                        className="p-2.5 bg-red-950/40 border border-red-900/50 rounded-lg text-red-400 text-[11px] font-medium leading-relaxed font-mono text-center flex items-center justify-center gap-1.5"
                      >
                        {turn.text}
                      </motion.div>
                    );
                  }

                  const isCallacy = turn.sender === "callacy";
                  return (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      key={tIdx}
                      className={`flex flex-col max-w-[85%] ${
                        isCallacy ? "self-start" : "self-end items-end"
                      }`}
                    >
                      <span className="text-[9px] font-bold text-slate-400 mb-1 px-1">
                        {isCallacy ? "🤖 Callacy Assistant" : "📞 Incoming Caller"}
                      </span>
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          isCallacy
                            ? "bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/50 shadow-md shadow-black/20"
                            : "bg-red-600 text-white rounded-tr-none shadow-md shadow-red-950/20"
                        }`}
                      >
                        {turn.text}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Smart Phone Footer / Action Area */}
            <div className="bg-slate-900 border-t border-slate-800 p-4 flex gap-2 items-center">
              {!simActive ? (
                <button
                  onClick={handleStartSimulation}
                  className="w-full bg-red-500 hover:bg-red-400 text-slate-950 font-bold py-3 px-4 rounded-xl text-center text-xs tracking-wider uppercase transition-all duration-150 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-950" />
                  Initiate Simulator Call
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ) : (
                <div className="w-full flex items-center justify-between gap-3">
                  <div className="text-[11px] text-slate-400 animate-pulse font-mono flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400 block animate-ping"></span>
                    Dialogue simulated...
                  </div>
                  <button
                    onClick={resetSimulation}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs py-1.5 px-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Reset & Call Again
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* AI Metadata recap (shows up dynamically after dialogue is complete) */}
          <AnimatePresence>
            {visibleTurns.length >= scenario.dialogue.length && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-5 bg-white dark:bg-black border border-slate-200/60 dark:border-gray-800 p-4 rounded-xl shadow-lg dark:shadow-none"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-gray-200 border-b border-slate-100 dark:border-gray-800 pb-2 mb-3">
                  <FileText className="w-4 h-4 text-red-500" />
                  Instant Post-Call CRM Metadata Sync
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  <div>
                    <span className="text-slate-400 dark:text-gray-500 block text-[10px]">INFERRED INTENT</span>
                    <span className="font-semibold text-slate-800 dark:text-gray-200 font-mono">{scenario.summary.intent}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 dark:text-gray-500 block text-[10px]">CALL DURATION</span>
                    <span className="font-semibold text-slate-800 dark:text-gray-200 font-mono">{scenario.summary.duration}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-400 dark:text-gray-500 block text-[10px]">CRM LOGGED OUTCOME</span>
                    <span className="font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-100/50 dark:border-red-900/40 px-2 py-0.5 rounded inline-block mt-0.5 font-mono">
                      {scenario.summary.outcome}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-400 dark:text-gray-500 block text-[10px]">INTEGRATION SYNC SUMMARY</span>
                    <span className="text-slate-600 dark:text-gray-400 block mt-0.5 font-mono text-[11px]">{scenario.summary.crmStatus}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

    </div>
  );
}

// Inline fallback for TrendingUp icon to keep it light
function TrendingUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
