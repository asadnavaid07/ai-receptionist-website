import { m } from "framer-motion";
import {
  Sparkles,
  Calendar,
  Zap,
  MessageSquare,
  Shield,
  Play,
  Check,
  Phone,
  GitBranch,
  PhoneIncoming,
  PhoneOutgoing,
  Plug,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
}

export default function WorkflowsSection({ isUS }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const leftItems = isUS
    ? [
        { icon: Calendar, title: "Appointment Booking", desc: "Smart scheduling with calendar sync", color: "from-red-500 to-red-600" },
        { icon: Zap, title: "Lead Qualification", desc: "Score and route every prospect the moment they call", color: "from-orange-500 to-amber-600" },
      ]
    : [
        { icon: Calendar, title: "Appointment Booking", desc: "Smart scheduling with calendar sync", color: "from-red-500 to-red-600" },
        { icon: Zap, title: "Lead Qualification", desc: "Score and route prospects instantly", color: "from-orange-500 to-amber-600" },
      ];

  const rightItems = isUS
    ? [
        { icon: MessageSquare, title: "Customer Support", desc: "Intelligent issue handling that resolves before it escalates", color: "from-emerald-500 to-green-600" },
        { icon: Shield, title: "Payment Recovery", desc: " Sensitive, empathetic conversations that actually convert", color: "from-rose-700 to-red-800" },
      ]
    : [
        { icon: MessageSquare, title: "Customer Support", desc: "AI-powered issue resolution", color: "from-emerald-500 to-green-600" },
        { icon: Shield, title: "Payment Recovery", desc: "Empathetic debt collection", color: "from-rose-700 to-red-800" },
      ];

  return (
    <section id="workflows" className="py-24 cv-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-background dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed " />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Industry-Ready Templates
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready-Made Flows for the Way Your{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
              Business Actually Works
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {isUS
              ? "No blank page, no guesswork. Every template here was built around how real businesses actually run their calls. Pick the one closest to your setup, adjust the voice to match your brand, and go live in minutes, not weeks.."
              : "Skip the blank page. Pick a template built around how real businesses take calls, then tweak it to sound like you. Live in minutes, not weeks."}
          </p>
        </m.div>

        {/* Central Flow Diagram with Surrounding Use Cases */}
        <div className="grid lg:grid-cols-3 gap-8 items-center mb-16">
          {/* Left Column */}
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {leftItems.map((item, i) => (
              <m.div
                key={i}
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-4 p-4 bg-background backdrop-blur rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg cursor-pointer group relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </m.div>
            ))}
          </m.div>

          {/* Center — Flow Visualization */}
         <m.div
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  whileHover={{
    scale: 1.02,
    rotateX: 4,
    rotateY: -4,
    boxShadow: "0px 30px 80px rgba(255, 0, 0, 0.15)",
  }}
  transition={{
    type: "spring",
    stiffness: 200,
    damping: 15,
  }}
  className="relative will-change-transform"
>
            <div className="bg-background backdrop-blur rounded-3xl p-8 border-2 border-primary/20 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">Callacy AI Agent Template</span>
              </div>

              <div className="space-y-4">
                <div className="_anim-shadow flex items-center gap-3 p-3 bg-gradient-to-r from-red-700 to-red-800 rounded-xl text-white">
                  <Play className="w-5 h-5" />
                  <span className="font-medium">Incoming Call</span>
                  <span className="ml-auto text-xs bg-white/20 px-2 py-1 rounded">Trigger</span>
                </div>

                <div className="flex justify-center">
                  <div className="_anim-scaley w-0.5 h-6 bg-gradient-to-b from-red-700 to-red-800" />
                </div>

                <div className="flex items-center gap-3 p-3 bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-700 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-sm">AI Greeting</span>
                    <p className="text-xs text-muted-foreground">Natural language response</p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="w-0.5 h-6 bg-gradient-to-b from-rose-500 to-red-500" />
                </div>

                <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                    <GitBranch className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-sm">Intent Detection</span>
                    <p className="text-xs text-muted-foreground">Route by customer intent</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <m.div
                    whileHover={{ scale: 1.05 }}
                    className="p-2 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg text-center"
                  >
                    <Check className="w-4 h-4 text-green-600 mx-auto mb-1" />
                    <span className="text-xs font-medium text-green-600">Book Appt</span>
                  </m.div>
                  <m.div
                    whileHover={{ scale: 1.05 }}
                    className="p-2 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg text-center"
                  >
                    <Phone className="w-4 h-4 text-red-600 mx-auto mb-1" />
                    <span className="text-xs font-medium text-red-600">Transfer</span>
                  </m.div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-red-700/20 to-red-800/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-full blur-2xl" />
          </m.div>

          {/* Right Column */}
          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {rightItems.map((item, i) => (
              <m.div
                key={i}
                whileHover={{ scale: 1.02, x: -5 }}
                className="flex items-center gap-4 p-4 bg-background backdrop-blur rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg cursor-pointer group relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </m.div>
            ))}
          </m.div>
        </div>

        {/* Node Types Strip */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {[
            { label: "Message", color: "bg-red-500" },
            { label: "Listen", color: "bg-orange-500" },
            { label: "Decision", color: "bg-amber-500" },
            { label: "API Call", color: "bg-emerald-500" },
            { label: "Transfer", color: "bg-sky-500" },
            { label: "Collect Data", color: "bg-violet-500" },
            { label: "End Call", color: "bg-slate-500" },
          ].map((node, i) => (
            <m.div
              key={i}
              whileHover={{ scale: 1.1, y: -2 }}
              className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <div className={`w-3 h-3 rounded-full ${node.color}`} />
              <span className="text-sm font-medium">{node.label}</span>
            </m.div>
          ))}
        </m.div>

        {/* Feature Cards */}
     <m.div
  initial="initial"
  whileInView="animate"
  viewport={{ once: true }}
  variants={staggerContainer}
  className="grid md:grid-cols-3 gap-8"
>
  {/* CARD 1 */}
  <m.div
    variants={fadeInUp}
    whileHover={{
      y: -10,
      scale: 1.03,
      boxShadow: "0 0 40px rgba(220, 38, 38, 0.35)",
    }}
    className="relative"
  >
    {/* glow layer */}
    <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300 bg-red-500/10 blur-2xl -z-10" />

    <Card className="h-full bg-background backdrop-blur border-slate-200 dark:border-slate-700 transition-all duration-300 hover:border-red-500/50">
      <CardHeader>
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center mb-4">
          <PhoneIncoming className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-lg">Inbound Campaigns</CardTitle>
      </CardHeader>

      <CardContent>
        <CardDescription className="text-base">
          {isUS
            ? " Every incoming call gets handled by an agent who knows your business, answers your most common questions, follows your exact process, and only escalates what genuinely needs a person. Queue times go down. Resolution rates go up."
            : "Seamlessly integrate Knowledgebase Q&A customer support with specific processes, eliminating queue time and achieving partial or complete automation of your most voluminous use cases."}
        </CardDescription>
      </CardContent>
    </Card>
  </m.div>

  {/* CARD 2 */}
  <m.div
    variants={fadeInUp}
    whileHover={{
      y: -10,
      scale: 1.03,
      boxShadow: "0 0 40px rgba(236, 72, 153, 0.35)",
    }}
    className="relative"
  >
    <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300 bg-pink-500/10 blur-2xl -z-10" />

    <Card className="h-full bg-background backdrop-blur border-slate-200 dark:border-slate-700 transition-all duration-300 hover:border-pink-500/50">
      <CardHeader>
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center mb-4">
          <PhoneOutgoing className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-lg">Outbound Campaigns</CardTitle>
      </CardHeader>

      <CardContent>
        <CardDescription className="text-base">
          {isUS
            ? "Callacy reaches out so your team does not have to. Re-engagement calls, appointment reminders, follow-up sequences, intelligent, natural-sounding, and completely automated. No robocalls. No scripts that feel like scripts."
            : "End Robocalls. Take an automated, yet humanized and intelligent approach for SMS, chat and phone calling for always-on or specific campaigns."}
        </CardDescription>
      </CardContent>
    </Card>
  </m.div>

  {/* CARD 3 */}
  <m.div
    variants={fadeInUp}
    whileHover={{
      y: -10,
      scale: 1.03,
      boxShadow: "0 0 40px rgba(251, 191, 36, 0.35)",
    }}
    className="relative"
  >
    <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300 bg-yellow-400/10 blur-2xl -z-10" />

    <Card className="h-full bg-background backdrop-blur border-slate-200 dark:border-slate-700 transition-all duration-300 hover:border-yellow-500/50">
      <CardHeader>
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center mb-4">
          <Plug className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-lg">Integrations</CardTitle>
      </CardHeader>

      <CardContent>
        <CardDescription className="text-base">
          {isUS
            ? "Works with any carrier and plugs into the tools your team already uses, so nothing needs to be rebuilt from scratch."
            : "APIs are available to connect your IVR with our Virtual PBX, supporting any carrier, as well as text for SMS and WhatsApp."}
        </CardDescription>
      </CardContent>
    </Card>
  </m.div>
</m.div>
      </div>
    </section>
  );
}