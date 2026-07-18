import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import {
  ArrowRight, Bot, ShieldCheck, Plug, Zap, Check,
  Headphones, PhoneCall, UserCheck, Calendar, Database, MessageSquare,
  UserPlus, Link2, KeyRound, PhoneIncoming, Terminal, type LucideIcon,
} from "lucide-react";

const CAPABILITIES: { title: string; description: string; icon: LucideIcon; href: string }[] = [
  { title: "AI Receptionist", description: "Greet callers professionally and route them according to your custom rules.", icon: Headphones, href: "/solutions/ai-receptionist" },
  { title: "Answer Calls", description: "Provide 24/7 coverage with natural-sounding voice responses.", icon: PhoneCall, href: "/solutions/ai-phone-answering" },
  { title: "Lead Qualification", description: "Collect key customer info and qualify priorities before human handoff.", icon: UserCheck, href: "/solutions/ai-lead-qualification" },
  { title: "Appointment Booking", description: "Schedule appointments directly into connected Google or Outlook calendars.", icon: Calendar, href: "/solutions/ai-appointment-booking" },
  { title: "CRM Integration", description: "Log call details, summaries, and lead status to Salesforce or HubSpot.", icon: Database, href: "/solutions/ai-crm-platform" },
  { title: "SMS Automation", description: "Follow up with instant text confirmations, booking links, and notes.", icon: MessageSquare, href: "/solutions/ai-text-messaging" },
];

const STEPS: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Create Account", description: "Create your Callacy account and initialize your workspace in under two minutes.", icon: UserPlus },
  { title: "Connect Your AI", description: "Connect ChatGPT, Claude, Gemini, Cursor, or your preferred AI assistant.", icon: Link2 },
  { title: "Secure Authorization", description: "Securely authorize using robust OAuth integrations or standard API keys.", icon: KeyRound },
  { title: "Start Answering Calls", description: "Start answering calls automatically with dedicated, natural voice agents 24/7.", icon: PhoneIncoming },
];

const PLATFORMS: {
  name: string; badge?: string; description: string; href: string;
  mono: string; tile: string; glow: string;
}[] = [
  { name: "ChatGPT", badge: "Popular", description: "Power voice lines with custom GPT-4o instructions, tools, and actions.", href: "/solutions/ai-custom-agents", mono: "G", tile: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/20", glow: "bg-emerald-500/15" },
  { name: "Claude", badge: "Enterprise", description: "Deliver articulate and contextual audio summaries via Claude's format.", href: "/solutions/ai-custom-agents", mono: "C", tile: "bg-orange-500/10 text-orange-600 dark:text-orange-400 ring-orange-500/20", glow: "bg-orange-500/15" },
  { name: "Gemini", badge: "Fastest", description: "Integrate ultra-fast Gemini Flash for low-latency interactions.", href: "/solutions/ai-custom-agents", mono: "G", tile: "bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-blue-500/20", glow: "bg-blue-500/15" },
  { name: "Cursor", description: "Let Cursor agents trigger voice test suites and debug call paths in real time.", href: "/solutions/ai-custom-agents", mono: "C", tile: "bg-slate-500/10 text-slate-600 dark:text-slate-300 ring-slate-500/20", glow: "bg-slate-500/15" },
  { name: "Windsurf", description: "Build end-to-end agents utilizing Windsurf Cascade for complex CRM tasks.", href: "/solutions/ai-custom-agents", mono: "W", tile: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 ring-cyan-500/20", glow: "bg-cyan-500/15" },
  { name: "MCP Compatible", badge: "Protocol Standard", description: "Fully compatible with any client supporting the Model Context Protocol.", href: "/solutions/api-integrations", mono: "M", tile: "bg-primary/10 text-primary ring-primary/20", glow: "bg-primary/15" },
];

export default function ForAiAgents() {
  useSEO({
    title: "Connect Your AI Agent to Callacy | Voice for AI Assistants",
    description:
      "Connect ChatGPT, Claude, Gemini, Cursor, Windsurf, or any MCP-compatible AI assistant to Callacy to answer calls, qualify leads, book appointments, and automate voice workflows.",
    canonical: "https://callacy.com/for-agents",
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />

      <main className="pt-20">
        {/* ── Hero (centered, no visual) ─────────────────────────────────── */}
        <section className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 -top-24 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute left-1/3 top-10 h-64 w-64 rounded-full bg-rose-500/10 blur-3xl" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative mx-auto max-w-3xl px-6 py-24 text-center lg:py-28"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5">
              <Bot className="h-3.5 w-3.5 text-primary" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                AI Agent Integration
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Connect Your AI Agent
              <span className="mt-1 block bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                to Callacy
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Connect ChatGPT, Claude, Gemini, Cursor, Windsurf, or any MCP-compatible AI
              assistant to Callacy to answer calls, qualify leads, schedule appointments,
              update CRMs, and automate customer conversations using natural language.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2">Start Free Trial <ArrowRight className="h-4 w-4" /></Button>
              </a>
              <a href="/llms.txt" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2 bg-white text-black hover:bg-white/90">
                  <Terminal className="h-4 w-4" /> View llms.txt
                </Button>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Secure OAuth</span>
              <span className="flex items-center gap-2"><Plug className="h-4 w-4 text-primary" /> MCP Standard</span>
              <span className="flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /> Zero-Latency Voice</span>
            </div>
          </motion.div>
        </section>

        {/* ── Capabilities ───────────────────────────────────────────────── */}
        <section className="bg-muted/30 py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex rounded-full border border-primary/20 bg-primary/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                Unified Capabilities
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                What Your AI Agent Can Do
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Supercharge customer experience by unlocking direct voice lines for your
                autonomous AI assistants. No intermediate human buffers required.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.map((c) => (
                <Link key={c.title} href={c.href}>
                  <div className="group flex h-full cursor-pointer flex-col rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_36px_-18px_rgba(15,23,42,0.3)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:scale-105">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                    <span className="mt-5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">
                      Explore Workflow
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Four steps ─────────────────────────────────────────────────── */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex rounded-full border border-primary/20 bg-primary/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                Integration Process
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Four Steps to Voice Automation
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Connect your autonomous AI agents directly to the global telephone grid in minutes.
              </p>
            </div>

            <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {/* connector line on lg */}
              <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
              {STEPS.map((s, i) => (
                <div key={s.title} className="relative flex flex-col items-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-background text-primary shadow-sm">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 max-w-[15rem] text-xs leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-12 flex max-w-3xl items-start gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-50/50 p-5 dark:bg-emerald-950/20">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p className="text-xs leading-relaxed text-foreground/80">
                <span className="font-semibold text-foreground">Enterprise-Grade OAuth &amp; Key Protection.</span>{" "}
                Your API connections are encrypted at rest and verified through third-party
                authorization logic. Callacy never stores plain-text secrets in downstream engines.
              </p>
            </div>
          </div>
        </section>

        {/* ── Integrate with any assistant (boxes centered, no code) ─────── */}
        <section className="bg-muted/30 py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex rounded-full border border-primary/20 bg-primary/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                Supported AI Platforms
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Integrate with Any Assistant
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Callacy supports standard web integrations, custom enterprise orchestrators, and
                works with any assistant supporting the{" "}
                <span className="font-semibold text-primary">Model Context Protocol (MCP)</span>.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PLATFORMS.map((p) => (
                <Link key={p.name} href={p.href}>
                  <div className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)]">
                    {/* corner glow */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${p.glow}`}
                    />
                    <div className="relative flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl font-serif text-base font-bold ring-1 ring-inset transition-transform duration-300 group-hover:scale-110 ${p.tile}`}>
                          {p.mono}
                        </span>
                        <h3 className="text-sm font-semibold tracking-tight">{p.name}</h3>
                      </div>
                      {p.badge && (
                        <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-primary">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <p className="relative mt-3.5 flex-1 text-xs leading-relaxed text-muted-foreground">{p.description}</p>
                    <div className="relative mt-4 flex items-center justify-between border-t border-border/60 pt-3.5">
                      <span className="text-[11px] font-medium text-primary">View connection parameters</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted transition-colors duration-300 group-hover:bg-primary">
                        <ArrowRight className="h-3 w-3 text-muted-foreground transition-all duration-300 group-hover:translate-x-px group-hover:text-white" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <p className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Works with any assistant supporting the Model Context Protocol (MCP).
            </p>
          </div>
        </section>

        {/* ── Final CTA (Start Free Trial only) ──────────────────────────── */}
        <section className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-rose-500 to-pink-600 p-12 text-center md:p-16">
            <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
              Scale Inbound Voice Instantly
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Bring Voice to Your AI Agent
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/85 sm:text-base">
              Connect your favorite AI assistant with Callacy and automate customer
              conversations, lead qualification, appointment scheduling, and business phone
              workflows — all from a single platform.
            </p>

            <div className="mt-8 flex justify-center">
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2 bg-white text-primary shadow-xl hover:bg-white/90">
                  Start Free Trial <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/80">
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> 14-day free trial</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> No setup fee</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Cancel anytime</span>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
