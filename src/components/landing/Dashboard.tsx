import { CalendarDays, BadgeDollarSign, Mic, FileText, BarChart3 } from "lucide-react";
import { useState } from "react";

const tabs = [
  {
    title: "Scheduling",
    desc: "Manage shifts & availability",
    icon: CalendarDays,
    color: "bg-blue-500 shadow-blue-500/40",
  },
  {
    title: "Payroll & Timesheets",
    desc: "Track hours & pay runs",
    icon: BadgeDollarSign,
    color: "bg-emerald-500 shadow-emerald-500/40",
  },
  {
    title: "AI Voice Agents",
    desc: "Automate calls & capture leads",
    icon: Mic,
    color: "bg-orange-500 shadow-orange-500/40",
  },
  {
    title: "Invoicing & Billing",
    desc: "Create invoices & get paid",
    icon: FileText,
    color: "bg-violet-500 shadow-violet-500/40",
  },
  {
    title: "Reports & Analytics",
    desc: "Real-time insights & growth",
    icon: BarChart3,
    color: "bg-rose-500 shadow-rose-500/40",
  },
];
const Dashboard = () => {
 const [active, setActive] = useState("Scheduling");

  return (
    <section className="relative overflow-hidden  px-4 py-16 ">
      <div className="mx-auto max-w-7xl text-center">
        
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border  dark:border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wide ">
          <CalendarDays className="h-4 w-4" />
          All-in-one AI operations platform
        </div>

        <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
          One Platform. Every Business{" "}
          <span className="text-red-500">Operation.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed  md:text-lg">
          Manage scheduling, payroll, AI voice agents, and invoicing from
          a single intelligent workspace built to scale your business.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.title;

            return (
              <button
                key={tab.title}
                onClick={() => setActive(tab.title)}
                className={`group flex items-center gap-4 rounded-lg border px-5 py-4 text-left transition-all duration-300 ${
                  isActive
                    ? "border-red-500/70 bg-red-500/10 shadow-[0_0_30px_rgba(239,68,68,0.25)]"
                    : "border-black dark:border-white/15 bg-white/[0.03] dark:hover:border-white/30 dark:hover:bg-white/[0.06]"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-lg transition-transform duration-300 group-hover:scale-105 ${tab.color}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold ">
                    {tab.title}
                  </h3>
                  <p className="mt-1 text-xs ">
                    {tab.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  )
}

export default Dashboard
