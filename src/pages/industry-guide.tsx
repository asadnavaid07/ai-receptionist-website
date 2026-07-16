import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import { getIndustryGuide, slugifyIndustry } from "@/data/industry-guides";
import {
  ArrowRight, ChevronRight, ExternalLink, FileText, Clock, Home,
  Users, Volume2, ShieldAlert, AlertTriangle, CalendarClock,
  Trophy, CheckCircle2, DollarSign, Tag, Headphones, Scale, Phone,
} from "lucide-react";

const EXPLORE_MORE = [
  { tag: "Pricing", title: "View Pricing", desc: "Simple plans that scale with your business", href: "/pricing", icon: DollarSign },
  { tag: "Compare", title: "Best AI Receptionists 2026", desc: "Services tested and ranked with real pricing", href: "/resources#best-ai-receptionists", icon: Trophy },
  { tag: "Solutions", title: "AI Phone Answering", desc: "24/7 automated call handling for your business", href: "/solutions/ai-phone-answering", icon: Phone },
  { tag: "Compare", title: "Compare Alternatives", desc: "See how Callacy stacks up against competitors", href: "/resources#compare", icon: Scale },
  { tag: "Solutions", title: "Lead Qualification", desc: "Qualify leads and book appointments automatically", href: "/solutions/ai-lead-qualification", icon: Headphones },
  { tag: "Solutions", title: "Customer Support", desc: "Answer every caller on the first ring", href: "/solutions/ai-customer-support", icon: Users },
];

export default function IndustryGuidePage({ slug }: { slug: string }) {
  const guide = getIndustryGuide(slug);

  useSEO({
    title: guide
      ? `AI Answering Service for ${guide.name} | Callacy`
      : "Industry Guide | Callacy",
    description: guide
      ? `${guide.tagline} Callacy answers every call for ${guide.name.toLowerCase()} 24/7.`
      : "Browse Callacy's AI receptionist guides by industry.",
    canonical: `https://callacy.com/guides/${slug}`,
  });

  if (!guide) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />
        <main className="mx-auto flex max-w-2xl flex-col items-center px-6 pt-40 pb-24 text-center">
          <h1 className="font-serif text-3xl font-semibold">Guide not found</h1>
          <p className="mt-3 text-muted-foreground">
            We don't have a guide for that industry yet.
          </p>
          <Link href="/guide">
            <Button className="mt-8">Browse all industries</Button>
          </Link>
        </main>
        <PublicFooter />
      </div>
    );
  }

  const Icon = guide.icon;
  const realityCards = [
    { label: "Work Environment", value: guide.environment, icon: Home, wrap: "border-sky-500/20 bg-sky-50/60 dark:bg-sky-950/20", chip: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
    { label: "Physical Reality", value: guide.physical, icon: Users, wrap: "border-violet-500/20 bg-violet-50/60 dark:bg-violet-950/20", chip: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
    { label: "Noise Level", value: guide.noise, icon: Volume2, wrap: "border-amber-500/20 bg-amber-50/60 dark:bg-amber-950/20", chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    { label: "Safety Risk", value: guide.safety, icon: ShieldAlert, wrap: "border-rose-500/20 bg-rose-50/60 dark:bg-rose-950/20", chip: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  ];

  const jobTints = [
    "border-emerald-500/20 bg-emerald-50/60 dark:bg-emerald-950/20",
    "border-sky-500/20 bg-sky-50/60 dark:bg-sky-950/20",
    "border-violet-500/20 bg-violet-50/60 dark:bg-violet-950/20",
    "border-amber-500/20 bg-amber-50/60 dark:bg-amber-950/20",
  ];

  const exploreTints = [
    "hover:border-sky-500/40 hover:bg-sky-50/50 dark:hover:bg-sky-950/20",
    "hover:border-amber-500/40 hover:bg-amber-50/50 dark:hover:bg-amber-950/20",
    "hover:border-violet-500/40 hover:bg-violet-50/50 dark:hover:bg-violet-950/20",
    "hover:border-rose-500/40 hover:bg-rose-50/50 dark:hover:bg-rose-950/20",
    "hover:border-emerald-500/40 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20",
    "hover:border-blue-500/40 hover:bg-blue-50/50 dark:hover:bg-blue-950/20",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />

      {/* pt clears the h-20 fixed nav */}
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-28 lg:px-8">
        {/* ── Breadcrumb ─────────────────────────────────────────────────── */}
        <nav className="flex items-center gap-1.5 border-b border-border/60 pb-4 text-xs text-muted-foreground">
          <Link href="/"><span className="cursor-pointer hover:text-primary">Home</span></Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/guide"><span className="cursor-pointer hover:text-primary">Guides</span></Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{guide.name}</span>
        </nav>

        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative isolate grid min-h-[calc(100vh-11rem)] grid-cols-1 items-center gap-12 py-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          {/* Ambient wash, clipped so negative offsets can't cause h-scroll */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute right-1/4 -top-10 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
          </div>

          {/* Left: copy */}
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 text-primary backdrop-blur-sm">
              <Icon className="h-3.5 w-3.5" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                {guide.name}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              AI Answering Service for {guide.name}{" "}
              <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                Stop Missing Calls
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {guide.tagline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={guide.productHref}>
                <Button size="lg" className="gap-2">
                  See AI Receptionist for {guide.name}
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="gap-2">
                  View Pricing <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-6">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <FileText className="h-3.5 w-3.5 text-primary" />
                {guide.guides.length} guides
              </span>
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                5 min avg read
              </span>
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                Answers 24/7
              </span>
            </div>
          </div>

          {/* Right: built visual (stands in for the reference photo) */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-square w-full max-w-md rounded-3xl border border-border/60 bg-gradient-to-br from-primary/10 via-card to-rose-500/10 p-8">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-rose-500 text-white shadow-lg">
                    <Icon className="h-8 w-8" />
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-border/60 bg-card/80 px-3 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Live
                  </span>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Never miss
                  </div>
                  <div className="mt-1 font-serif text-2xl font-semibold leading-tight">
                    {guide.emergencyTypes[0]}
                  </div>
                </div>

                <div className="space-y-2">
                  {guide.emergencyTypes.map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/70 px-3 py-2 backdrop-blur-sm"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Phone className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-xs text-foreground/80">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ── Guide cards ────────────────────────────────────────────────── */}
        <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guide.guides.map((g, i) => {
            const accent = g.category === "Getting Started"
              ? "border-l-sky-500 bg-sky-50/60 dark:bg-sky-950/20"
              : "border-l-violet-500 bg-violet-50/60 dark:bg-violet-950/20";
            return (
              <Link key={i} href={`/guides/${guide.slug}/${slugifyIndustry(g.question)}`}>
                <div className={`group h-full cursor-pointer rounded-xl border border-border/60 border-l-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-18px_rgba(15,23,42,0.3)] ${accent}`}>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {g.category}
                  </span>
                  <p className="mt-2 text-sm font-medium leading-snug text-foreground">
                    {g.question}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <Clock className="h-3 w-3" /> 5 min read
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </section>

        {/* ── Reality ────────────────────────────────────────────────────── */}
        <section className="mt-20">
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            The Reality of Running {guide.name}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Understanding why {guide.name.toLowerCase()} miss calls — and why it matters.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {realityCards.map((c) => (
              <div key={c.label} className={`flex items-start gap-3 rounded-2xl border p-4 ${c.wrap}`}>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${c.chip}`}>
                  <c.icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="mt-1 text-sm text-foreground">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-rose-500/20 bg-rose-50/60 p-4 dark:bg-rose-950/20">
              <div className="flex items-center gap-2 text-sm font-semibold text-rose-600 dark:text-rose-400">
                <AlertTriangle className="h-4 w-4" /> Emergency Call Types
              </div>
              <ul className="mt-3 space-y-1.5">
                {guide.emergencyTypes.map((t) => (
                  <li key={t} className="flex gap-2 text-xs text-muted-foreground">
                    <span className="text-rose-500">•</span> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-500/20 bg-amber-50/60 p-4 dark:bg-amber-950/20">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                <CalendarClock className="h-4 w-4" /> Peak Call Seasons
              </div>
              <ul className="mt-3 space-y-1.5">
                {guide.peakSeasons.map((t) => (
                  <li key={t} className="flex gap-2 text-xs text-muted-foreground">
                    <span className="text-amber-500">•</span> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-50/60 p-4 dark:bg-emerald-950/20">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <Trophy className="h-4 w-4" /> Competitive Reality
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {guide.competitive}
              </p>
            </div>
          </div>
        </section>

        {/* ── Missed call cost ───────────────────────────────────────────── */}
        <section className="mt-20">
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            What's a Missed Call Really Costing You?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Every unanswered call is work that goes to your competitor. Here's what's on the line:
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {guide.jobs.map((j, i) => (
              <div key={j.name} className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${jobTints[i % jobTints.length]}`}>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/70 text-primary dark:bg-white/10">
                    <Tag className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-foreground">{j.name}</div>
                    <div className="text-[11px] text-muted-foreground">Per opportunity</div>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-white">
                  {j.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Phone problems ─────────────────────────────────────────────── */}
        <section className="mt-20">
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Common {guide.name} Phone Problems — and How AI Solves Them
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            These aren't hypothetical scenarios. They're the daily reality.
          </p>

          <div className="mt-6 space-y-4">
            {guide.problems.map((p) => (
              <div key={p.problem} className="overflow-hidden rounded-2xl border border-border/60">
                <div className="border-l-4 border-l-rose-500 bg-rose-50/50 p-5 dark:bg-rose-950/20">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
                    {p.problem}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.detail}</p>
                </div>
                <div className="flex items-start gap-2.5 border-l-4 border-l-emerald-500 bg-emerald-50/50 p-5 dark:bg-emerald-950/20">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <p className="text-xs leading-relaxed text-foreground/80">{p.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Why choose ─────────────────────────────────────────────────── */}
        <section className="mt-20 overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/[0.07] via-card to-rose-500/[0.07] p-8 md:p-12">
          <h2 className="max-w-2xl font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Why {guide.name} Choose Callacy Over a Human Receptionist
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every missed call is work that goes to your competitor. For {guide.name.toLowerCase()},
            that's not just frustrating — it's a direct hit to your bottom line.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">
              Callacy is the AI answering service built for {guide.name.toLowerCase()}.
            </span>{" "}
            It answers instantly, captures every detail, and books straight into your calendar —
            around the clock, without the cost and turnover of hiring reception staff.
          </p>

          <ul className="mt-6 grid max-w-3xl gap-2.5 sm:grid-cols-2">
            {guide.whyBullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 rounded-xl border border-border/50 bg-card/60 p-3 text-sm text-foreground/80 backdrop-blur-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 border-t border-primary/15 pt-8 sm:flex-row">
            <Link href="/pricing">
              <Button size="lg" className="gap-2">View Pricing <ArrowRight className="h-4 w-4" /></Button>
            </Link>
            <Link href="/resources#compare">
              <Button size="lg" variant="outline" className="gap-2">
                Compare Callacy vs Competitors <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>

        {/* ── Explore more ───────────────────────────────────────────────── */}
        <section className="mt-24 text-center">
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Explore More Resources
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Discover how Callacy helps businesses like yours
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
            {EXPLORE_MORE.map((c, i) => (
              <Link key={c.title} href={c.href}>
                <div className={`group h-full cursor-pointer rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-18px_rgba(15,23,42,0.3)] ${exploreTints[i % exploreTints.length]}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {c.tag}
                    </span>
                    <c.icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-foreground transition group-hover:text-primary">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
