import { m } from "framer-motion";
import { Link } from "wouter";
import {
  Zap,
  AlertTriangle,
  TrendingUp,
  BellRing,
  Calendar,
  Headphones,
  Ticket,
  ArrowRight,
  GitBranch,
  Shield,
} from "lucide-react";
import { fadeInUp, getAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
}

export default function FeaturesSection({ isUS }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const actionItems = isUS
    ? [
        { icon: AlertTriangle, trigger: "Hints at canceling", action: "A ticket opens, and the right person on your team gets a heads-up before the call even ends.", color: "from-amber-500 to-orange-500", emoji: "🟠" },
        { icon: TrendingUp, trigger: "Sounds like a high-value lead", action: "Your sales team gets an instant alert so they can step in at exactly the right moment.", color: "from-green-500 to-emerald-500", emoji: "🟢" },
        { icon: BellRing, trigger: "Gets frustrated or urgent", action: "The call escalates live. A human takes over with full context, no awkward handoff.", color: "from-red-500 to-rose-500", emoji: "🔴" },
        { icon: Calendar, trigger: "Wants to book something", action: "The appointment is added straight to your calendar. Confirmed, locked in, done.", color: "from-blue-500 to-cyan-500", emoji: "🔵" },
        { icon: Headphones, trigger: "Calls when no one is around", action: "Callacy steps in seamlessly. A human can always jump in. It is just never required.", color: "from-gray-400 to-gray-500", emoji: "⚪" },
        { icon: Ticket, trigger: "Reports a problem", action: "The details are logged, and a follow-up is automatically sent through the appropriate channel.", color: "from-purple-500 to-violet-500", emoji: "🟣" },
      ]
    : [
        { icon: AlertTriangle, trigger: "Hints at canceling", action: "The retention signal triggers an instant alert. The right person on your team hears about it while the customer is still on the line, with the conversation already on screen.", color: "from-amber-500 to-orange-500", emoji: "🟠" },
        { icon: TrendingUp, trigger: "Sounds like a high-value lead", action: "Buying intent gets flagged the moment it appears. Your sales rep gets a notification straight away. They can listen in, take over, or let Callacy close the booking themselves.", color: "from-green-500 to-emerald-500", emoji: "🟢" },
        { icon: BellRing, trigger: "Gets frustrated or urgent", action: "The call gets handed across in real time. Your team member picks up with the customer's name, history, and request already pulled up. No awkward 'can you repeat that' moments.", color: "from-red-500 to-rose-500", emoji: "🔴" },
        { icon: Calendar, trigger: "Wants to book something", action: "The appointment lands on your calendar before the caller has hung up. Confirmation goes out by SMS straight away. Travel time and prep buffers built in if you've set them.", color: "from-blue-500 to-cyan-500", emoji: "🔵" },
        { icon: Headphones, trigger: "Calls when no one's around", action: "Late at night. Weekend. Public holiday. Callacy answers the same way it would at the start of the working day. You walk in to bookings already in the diary, not voicemails waiting to be returned.", color: "from-gray-400 to-gray-500", emoji: "⚪" },
        { icon: Ticket, trigger: "Reports a problem", action: "The complaint is logged with full context. A ticket opens automatically, the right team member is notified, and the customer gets a follow-up message through whichever channel they prefer.", color: "from-purple-500 to-violet-500", emoji: "🟣" },
      ];

  return (
    <section
      id="features"
      aria-label="From Conversation to Action – Callacy AI Core Features"
      className="py-24 cv-auto relative overflow-hidden bg-background dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-700/10 to-red-800/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            {isUS ?"Callacy Closes It..!!":"It Listens. It Decides. It Closes."

            }
            
          </span>
          {isUS &&

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            From Conversation to Action —{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
              Automatically
            </span>
          </h2>
          }
          {!isUS &&
<h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Every Call Ends With Something{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
              Booked, Sent, or Sorted
            </span>
          </h2>
          }
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            {isUS
              ? "Ordinary phone tools stop working the second the call ends. Callacy keeps going. Every call gets processed in real context. The words. The tone. The intent. The action that fits. Then it acts on what the caller actually needed, while they are still on the line."
              : "Most phone tools take a message. Callacy takes action. Whatever the caller actually wanted, the next step is already moving by the time they hang up. Bookings on the calendar. Quotes in the inbox. Tickets in the system. You catch up after the fact, with everything logged."}
          </p>
        </m.div>

        {/* Action Examples */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <p className="text-center text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider mb-8 font-medium">
          {isUS ? "When a caller speaks, Callacy can:":"When a Caller Rings in, Callacy can:"}
           
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {actionItems.map((item, i) => (
              <m.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(0.1 * i, 0.2) }}
                className="group relative p-5  rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-sm hover:shadow-md hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className="relative flex flex-col justify-center items-center  gap-4">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-900 text-center dark:text-white font-medium mb-1">{item.trigger}</p>
                    <div className="flex items-center text-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                      
                      <span>{item.action}</span>
                    </div>
                  </div>
                </div>
              </m.div>
            ))}
          </div>
        </m.div>

        {/* Reinforcement Line */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <div className="inline-block p-6 rounded-2xl bg-gradient-to-r from-red-700/5 via-red-800/5 to-pink-500/5 dark:from-red-700/10 dark:via-red-800/10 dark:to-pink-500/10 border border-primary/20">
            <p className="text-slate-500 dark:text-slate-400 text-lg mb-2">
              {isUS
                ? "This is not a basic phone menu bolted onto a business line. It is a voice engine that runs your entire call workflow throughout the conversation."
                : "This isn't a fancy answering machine tacked onto your business line. It's a voice platform that runs the whole call from start to finish, then handles whatever the call sets off."}
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Callacy is a{" "}
              <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
                 {isUS ?"autonomous voice workflow engine":"full voice operations platform."}
              </span>
            </p>
          </div>
        </m.div>

        {/* Core Capabilities Links */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid md:grid-cols-3 gap-4"
        >
          <Link href="/voice-workflow-automation">
            <div className="p-5 h-[200px] flex justify-center flex-col items-start rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all cursor-pointer group hover:shadow-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center">
                  <GitBranch className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold group-hover:text-primary transition-colors">Voice Workflow Automation</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {isUS
                  ? "Every call automatically triggers the next action. Bookings, tickets, and alerts are all handled as soon as intent is clear."
                  : "Every conversation kicks off the next step automatically. Bookings, quotes, follow-ups, and team alerts all happen the second the call confirms intent."}
              </p>
              <div className="mt-3 flex items-center text-sm text-primary font-medium">
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>
          <Link href="/missed-call-automation">
            <div className="p-5 rounded-2xl h-[200px] flex justify-center flex-col items-start  border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all cursor-pointer group hover:shadow-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold group-hover:text-primary transition-colors">{isUS?"Missed Call Automation":"After-Hours Call Coverage"}</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {isUS
                  ? "When your team is unavailable, your virtual receptionist steps in. Nothing slips past a weekend, midnight, or lunch break"
                  : "Calls that miss your team don't go anywhere quiet. Callacy picks up the way you would if you were sitting at the front desk yourself."}
              </p>
              <div className="mt-3 flex items-center text-sm text-primary font-medium">
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>
          <Link href="/white-label-ai-calling">
            <div className="p-5 rounded-2xl border h-[200px] flex justify-center flex-col items-start  border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all cursor-pointer group hover:shadow-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold group-hover:text-primary transition-colors">White-Label AI Calling</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {isUS
                  ? "Launch your own branded voice platform built on top of ours. Ready to deploy, ready to resell."
                  : "Sell Callacy under your own name. Your branding, your domain, your voice. We sit in the background so your customers never see us."}
              </p>
              <div className="mt-3 flex items-center text-sm text-primary font-medium">
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>
        </m.div>
      </div>
    </section>
  );
}