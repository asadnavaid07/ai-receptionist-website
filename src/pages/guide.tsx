import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { ArrowRight } from "lucide-react";
import { useSEO } from "@/lib/seo";
import { CARD_TINTS, DirectoryCard } from "@/components/resources/directory-card";
import { INDUSTRY_GUIDE_LIST } from "@/data/industry-guides";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Group the shared guide list by category, preserving source order so the
// section order stays stable.
const CATEGORY_ORDER = [
  "Trades & Services",
  "Automotive",
  "Medical & Wellness",
  "Professional Services",
  "Hospitality & Personal Care",
];

const GROUPS = CATEGORY_ORDER.map((name) => ({
  name,
  industries: INDUSTRY_GUIDE_LIST.filter((g) => g.category === name),
})).filter((group) => group.industries.length > 0);

export default function Guide() {
  useSEO({
    title: "Industry Guides | AI Receptionist by Profession | Callacy",
    description:
      "Browse Callacy's AI receptionist guides by industry — trades, automotive, medical, professional services and hospitality. See how each profession handles calls, bookings and after-hours cover.",
    canonical: "https://callacy.com/guide",
  });

  const industryCount = INDUSTRY_GUIDE_LIST.length;

  return (
    <>
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        {/* pt clears the h-20 fixed nav */}
        <main className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-8">
          {/* ── Hero ───────────────────────────────────────────────────────── */}
          <div className="relative isolate">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -top-16 left-1/3 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
              <div className="absolute -right-16 top-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Industry Guides
                </span>
              </div>

              <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Tailored for your{" "}
                <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                  profession
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                See how Callacy handles the phones for your line of work — the calls that come
                in, the jobs they turn into, and what it costs to stop missing them.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <div className="flex items-baseline gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-serif text-2xl font-semibold tabular-nums">
                    {industryCount}
                  </span>
                  <span className="text-xs text-muted-foreground">Industries</span>
                </div>
                <div className="flex items-baseline gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-serif text-2xl font-semibold tabular-nums">
                    {GROUPS.length}
                  </span>
                  <span className="text-xs text-muted-foreground">Categories</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-xs text-muted-foreground">Updated weekly</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Industry categories ────────────────────────────────────────── */}
          {GROUPS.map((group) => (
            <section
              key={group.name}
              id={slugify(group.name)}
              className="mt-12 scroll-mt-24"
            >
              <div className="mb-5 flex items-baseline gap-3">
                <h2 className="whitespace-nowrap font-serif text-lg font-semibold tracking-tight">
                  {group.name}
                </h2>
                <span className="whitespace-nowrap text-xs text-muted-foreground">
                  {group.industries.length}{" "}
                  {group.industries.length === 1 ? "industry" : "industries"}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.industries.map((industry, i) => (
                  <DirectoryCard
                    key={industry.slug}
                    href={`/guides/${industry.slug}`}
                    icon={industry.icon}
                    title={industry.name}
                    description={industry.tagline}
                    meta="Read guide"
                    tint={CARD_TINTS[i % CARD_TINTS.length]}
                  />
                ))}
              </div>
            </section>
          ))}

          {/* ── CTA ────────────────────────────────────────────────────────── */}
          <div className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-rose-500 to-pink-600 p-10 text-center md:p-14">
            <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              Ready to Transform Your Business Calls?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 sm:text-base">
              Join thousands of businesses using Callacy's AI phone agents to automate call
              handling and drive real outcomes.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-primary shadow-xl hover:bg-white/90">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <Link href="/resources">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 bg-white/20 !text-black backdrop-blur-sm hover:bg-white/30"
                >
                  Browse All Resources
                </Button>
              </Link>
            </div>
          </div>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
