import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import { getIndustryGuide, slugifyIndustry } from "@/data/industry-guides";
import {
  ChevronRight, Check, CheckCircle2, ArrowRight,
  Phone, ClipboardCheck, CalendarCheck, ShieldCheck, PhoneOutgoing,
} from "lucide-react";

/**
 * Dummy per-question article at /guides/:industry/:blog.
 *
 * Content is generated from the industry's guide profile — it's placeholder
 * marketing copy meant to demonstrate the layout, not fact-checked claims.
 */

const HELP_ROWS = [
  { icon: Phone, title: "AI receptionist for missed & busy calls — keep your existing number", body: "When you can't reach your phone, Callacy answers only the calls you miss via call forwarding, so your existing number stays the same." },
  { icon: ClipboardCheck, title: "Call summaries + full transcripts after every call", body: "Callacy handles the conversation and sends a readable summary and full transcript, so you never miss key details like address, scope, and urgency." },
  { icon: CalendarCheck, title: "Automatic booking into your calendar", body: "When timing matters, Callacy can collect job details and book directly into your calendar so the caller doesn't hang up and call a competitor." },
  { icon: ShieldCheck, title: "Spam filtering for inbound calls", body: "When robocalls and telemarketers eat up your time, Callacy screens and filters obvious spam so you focus on real customers." },
  { icon: PhoneOutgoing, title: "AI makes calls for you + hold-for-you", body: "When you need something handled without stopping work, Callacy can place outbound calls for you and return the result in a summary." },
];

export default function IndustryGuideArticle({
  industry,
  blog,
}: {
  industry: string;
  blog: string;
}) {
  const guide = getIndustryGuide(industry);
  const item = guide?.guides.find((g) => slugifyIndustry(g.question) === blog);

  useSEO({
    title: item ? `${item.question} | Callacy` : "Guide | Callacy",
    description: item && guide
      ? `${item.question} — how Callacy helps ${guide.name.toLowerCase()} answer every call.`
      : "Callacy industry guide.",
    canonical: `https://callacy.com/guides/${industry}/${blog}`,
  });

  if (!guide || !item) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />
        <main className="mx-auto flex max-w-2xl flex-col items-center px-6 pt-40 pb-24 text-center">
          <h1 className="font-serif text-3xl font-semibold">Guide not found</h1>
          <p className="mt-3 text-muted-foreground">We don't have that guide yet.</p>
          <Link href={`/guides/${industry}`}>
            <Button className="mt-8">Back to guides</Button>
          </Link>
        </main>
        <PublicFooter />
      </div>
    );
  }

  const Icon = guide.icon;
  const answer = `You keep missing calls because ${guide.physical.toLowerCase()} — you often can't hear the phone over ${guide.noise.toLowerCase()}, and you can't stop mid-task without risking mistakes, so calls roll to voicemail or get ignored. Callacy fixes this by answering for you when you can't, capturing the lead and sending you a clear summary (and even booking the job) without you touching your phone.`;

  const faqs = [
    {
      q: `Why do customers stop trying after one missed call to a ${guide.singular}?`,
      a: `${guide.name} customers often call several businesses at once, and the first one to answer and schedule wins. ${guide.competitive}. Callacy keeps you in that race by answering immediately when you can't and sending you the lead details so you can close it fast.`,
    },
    {
      q: `How does Callacy answer calls if customers dial my normal number?`,
      a: `Callacy uses call forwarding, so calls go to Callacy only when you don't pick up (or when you're busy, offline, or after-hours) — callers still dial your regular number and don't see a different one.`,
    },
    {
      q: `Can Callacy handle after-hours emergency ${guide.singular} calls?`,
      a: `Yes — Callacy can answer 24/7, capture the emergency details (like ${guide.emergencyTypes[0].toLowerCase()}), and either book the earliest slot or mark it urgent so you can decide, while still giving the caller a professional response.`,
    },
    {
      q: `What if Callacy can't answer a pricing or scope question?`,
      a: `Callacy can be configured to collect the details you need and tell the caller you'll follow up, then it sends you the transcript and action items so you can quote accurately without guessing on the phone.`,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-28 lg:px-8">
        {/* ── Breadcrumb ─────────────────────────────────────────────────── */}
        <nav className="flex flex-wrap items-center gap-1.5 border-b border-border/60 pb-4 text-xs text-muted-foreground">
          <Link href="/"><span className="cursor-pointer hover:text-primary">Home</span></Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/guide"><span className="cursor-pointer hover:text-primary">Guides</span></Link>
          <ChevronRight className="h-3 w-3" />
          <Link href={`/guides/${guide.slug}`}><span className="cursor-pointer hover:text-primary">{guide.name}</span></Link>
          <ChevronRight className="h-3 w-3" />
          <span className="line-clamp-1 text-foreground">{item.question}</span>
        </nav>

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="pt-8">
          <span className="inline-flex rounded-full border border-border/60 bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">
            For {guide.name}
          </span>
          <h1 className="mt-5 font-serif text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl">
            {item.question}
          </h1>
        </div>

        {/* ── Hero banner ────────────────────────────────────────────────── */}
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border/60">
          <img
            src="/BlogPictures/top-ai-receptionist-software-for-hr-departments.webp"
            alt={item.question}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-rose-500 text-white shadow-xl ring-4 ring-background/40">
            <Icon className="h-7 w-7" />
          </span>
          <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            For {guide.name}
          </span>
        </div>

        {/* ── Answer callout ─────────────────────────────────────────────── */}
        <div className="mt-8 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-muted/40 p-5">
          <p className="text-base leading-relaxed text-foreground/80">{answer}</p>
        </div>

        {/* ── Body ───────────────────────────────────────────────────────── */}
        <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Callacy also solves the on-the-job noise issue: {guide.noise.toLowerCase()} can
            drown out your ringtone and make you sound unreliable even if you do answer. Callacy
            answers in a quiet, consistent environment, asks what the customer needs, and sends
            you a summary and transcript so you can respond between jobs instead of trying to
            talk over the work.
          </p>
          <p>
            It also reduces the schedule chaos that causes missed callbacks: a {guide.singular}{" "}
            juggling several jobs a day can't stop to take every inbound call, write down details,
            and negotiate timing while heading to the next one. Callacy can capture the caller's
            details, filter spam, and book directly into your calendar so you don't lose{" "}
            {guide.jobs[0].name.toLowerCase()} work simply because you were busy and the lead
            went cold.
          </p>
        </div>

        {/* ── How Callacy helps ──────────────────────────────────────────── */}
        <h2 className="mt-12 font-serif text-2xl font-semibold tracking-tight">
          How Callacy Helps {guide.name}
        </h2>
        <div className="mt-5 space-y-3">
          {HELP_ROWS.map((row) => (
            <div key={row.title} className="flex items-start gap-3 rounded-2xl border border-border/60 bg-card p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <row.icon className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight">{row.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{row.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── FAQ ────────────────────────────────────────────────────────── */}
        <h2 className="mt-12 font-serif text-2xl font-semibold tracking-tight">
          Common Questions
        </h2>
        <div className="mt-5 divide-y divide-border/60 border-y border-border/60">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="text-base font-semibold text-foreground">{f.q}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>

        {/* ── CTA ────────────────────────────────────────────────────────── */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-rose-500 to-pink-600 p-8 text-center md:p-12">
          <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
            Stop losing {guide.jobs[0].name.toLowerCase()} jobs because you were busy working.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85">
            Set Callacy to answer missed and busy calls while you're on the job, then review the
            summaries between jobs — so every lead gets a fast, professional response.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={guide.productHref}>
              <Button size="lg" className="gap-2 bg-white text-primary shadow-xl hover:bg-white/90">
                Learn More About AI Receptionist <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-white/50 bg-white/15 !text-white backdrop-blur-sm hover:bg-white/25">
                Start Free Trial
              </Button>
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/80">
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> 1-minute setup</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Works with all carriers</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> No technical skills needed</span>
          </div>
        </div>

        {/* ── Back link ──────────────────────────────────────────────────── */}
        <div className="mt-10">
          <Link href={`/guides/${guide.slug}`}>
            <span className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-primary">
              <CheckCircle2 className="h-4 w-4" />
              More {guide.name} guides
            </span>
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
