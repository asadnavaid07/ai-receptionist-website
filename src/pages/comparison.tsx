import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Clock3,
  ExternalLink,
  Minus,
  Scale,
  Sparkles,
  TrendingDown,
  Users,
  Wallet,
  X,
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import ExploreAISummary from "@/components/blog/ExploreAISummary";
import SharePost from "@/components/blog/SharePost";
import {
  callacyRow,
  comparisonCards,
  hiringColumns,
  priceRows,
  whyCallacy,
  type PriceRow,
  type RowGroup,
} from "@/components/comparison/data";

const filters: { key: RowGroup | "all"; label: string }[] = [
  { key: "all", label: "All services" },
  { key: "human", label: "Human services" },
  { key: "ai", label: "AI receptionists" },
];

/**
 * Head-to-head grid. Tiles are presentational except the one linked pair below.
 * Names are the real competitors from the comparison data plus Abby Connect.
 */
const HEAD_TO_HEAD = [
  "Abby Connect", "Avoca", "Smith.ai", "AnswerForce", "Ruby", "Nexa",
  "AnswerConnect", "Numa", "My AI Front Desk", "Goodcall", "Phonely", "Rosie",
  "Synthflow", "Dialzara", "Upfirst", "Grasshopper",
];

/** Pairs that have a real comparison page — rendered as links, not static tiles. */
const HEAD_TO_HEAD_LINKS: Record<string, string> = {
  "Smith.ai|Goodcall": "/comaprison/smithai-vs-goodcall",
};

const pairKey = (a: string, b: string) => `${a}|${b}`;

const ALL_HEAD_TO_HEAD_PAIRS: [string, string][] = HEAD_TO_HEAD.flatMap((a, i) =>
  HEAD_TO_HEAD.slice(i + 1).map((b) => [a, b] as [string, string]),
);

// Show 8. Linked pairs are hoisted to the front so they lead the grid.
const HEAD_TO_HEAD_PAIRS: [string, string][] = (() => {
  const isLinked = ([a, b]: [string, string]) => Boolean(HEAD_TO_HEAD_LINKS[pairKey(a, b)]);
  const linked = ALL_HEAD_TO_HEAD_PAIRS.filter(isLinked);
  const rest = ALL_HEAD_TO_HEAD_PAIRS.filter((p) => !isLinked(p));
  return [...linked, ...rest].slice(0, 8);
})();

const pairTagline = (a: string, b: string) =>
  `${a} and ${b}, compared side by side`;
const pairDescription = (a: string, b: string) =>
  `Compare ${a} and ${b} on pricing, per-call fees, call handling, integrations, and which one is the better fit for your business.`;

const heroStats = [
  { icon: Wallet, value: "16", label: "services compared" },
  { icon: TrendingDown, value: "93%", label: "less than managed AI" },
  { icon: Clock3, value: "15 min", label: "to go live" },
];

function VerdictPill({ row }: { row: PriceRow }) {
  const styles: Record<PriceRow["tone"], string> = {
    save: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20",
    match: "bg-gray-100 text-gray-700 ring-gray-500/20 dark:bg-gray-800/60 dark:text-gray-300 dark:ring-gray-500/20",
    tradeoff: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/30 dark:text-amber-400 dark:ring-amber-500/20",
  };
  const Icon = row.tone === "save" ? TrendingDown : row.tone === "match" ? Minus : AlertTriangle;
  return (
    <span
      className={`inline-flex items-start gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold leading-snug ring-1 ring-inset ${styles[row.tone]}`}
    >
      <Icon className="mt-px h-3.5 w-3.5 shrink-0" />
      {row.verdict}
    </span>
  );
}

export default function ComparisonPage() {
  const [location] = useLocation();
  const [filter, setFilter] = useState<RowGroup | "all">("all");
  const prefix = ["/uk", "/au", "/ca", "/nz"].find((item) => location === item || location.startsWith(`${item}/`)) ?? "";
  const contactHref = prefix ? `${prefix}/contact` : "/contact-us";
  const rows = filter === "all" ? priceRows : priceRows.filter((row) => row.group === filter);

  return (
    <PublicPageLayout
      title="Callacy vs Competitors"
      description="Compare Callacy with Smith.ai, Ruby, Goodcall, Rosie, Avoca, AnswerForce and more. Real published pricing, honest trade-offs, and what each service actually does after the call."
    >
      <div className="min-h-screen overflow-x-hidden bg-white text-gray-900 selection:bg-red-700 selection:text-white dark:bg-black dark:text-white">
        {/* ================= BREADCRUMB ================= */}
        <nav aria-label="Breadcrumb" className="border-b border-gray-100 bg-gray-50/60 px-4 py-4 dark:border-gray-900 dark:bg-gray-950/60">
          <ol className="mx-auto flex max-w-6xl items-center gap-2 text-xs text-gray-500">
            <li>
              <Link href={prefix || "/"} className="transition-colors hover:text-red-700">
                Home
              </Link>
            </li>
            <ChevronRight className="h-3 w-3 text-gray-300" />
            <li className="font-semibold text-gray-900 dark:text-gray-200">Comparisons</li>
          </ol>
        </nav>

        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden px-4 pb-14 pt-10 sm:pb-16 sm:pt-14">
          {/* ambient glow + grid */}
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(120,120,120,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,120,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[380px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(185,28,28,0.10),transparent_70%)]" />

          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
            {/* copy */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-red-700/15 bg-red-50/80 px-3 py-1.5 text-[11px] font-bold text-red-700 backdrop-blur dark:bg-red-950/30 dark:text-red-400">
                <Sparkles className="h-3.5 w-3.5" />
                Updated July 2026 · Prices verified from source
              </span>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                Callacy vs Competitors.
                <span className="mt-1.5 block bg-gradient-to-r from-red-700 via-red-600 to-red-800 bg-clip-text text-transparent">
                  The honest comparison.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-6 text-gray-600 dark:text-gray-400 sm:text-base sm:leading-7">
                Every price below comes from the provider's own pricing page. We show where Callacy costs less —{" "}
                <span className="font-semibold text-gray-900 dark:text-gray-200">and where it doesn't.</span>
              </p>

              <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href={`${prefix}/pricing`}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gray-950 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-gray-950/20 transition hover:bg-red-700 hover:shadow-red-700/25 dark:bg-white dark:text-black dark:hover:bg-red-700 dark:hover:text-white"
                >
                  See Callacy Pricing
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
               
              </div>

              <div className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-4 border-t border-gray-200 dark:border-white/10 pt-6">
                <ExploreAISummary compact url="https://callacy.com/comparison" title="Callacy vs Competitors — The honest comparison" />
                <SharePost compact url="https://callacy.com/comparison" title="Callacy vs Competitors — The honest comparison" heading="Share this page" />
              </div>
            </div>

            {/* stat tiles */}
            {/* <div className="grid gap-px overflow-hidden rounded-2xl border border-gray-200/80 bg-gray-200/80 dark:border-gray-800 dark:bg-gray-800">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-4 bg-white/90 p-4 backdrop-blur dark:bg-gray-950 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-500">
                    <stat.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xl font-extrabold tracking-tight tabular-nums sm:text-2xl">{stat.value}</p>
                    <p className="text-xs font-medium text-gray-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div> */}
          </div>
        </section>

        {/* ================= QUICK PRICE COMPARISON ================= */}
        <section id="price-comparison" className="scroll-mt-24 px-4 pb-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Quick price comparison</h2>
                <p className="mt-3 max-w-xl text-sm text-gray-600 dark:text-gray-400">
                  Entry-tier pricing as published in July 2026. Click any provider to verify it at the source.
                </p>
              </div>

              {/* segmented control */}
              <div className="inline-flex rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-gray-800 dark:bg-gray-950">
                {filters.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setFilter(item.key)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                      filter === item.key
                        ? "bg-white text-gray-900 shadow-sm dark:bg-gray-800 dark:text-white"
                        : "text-gray-500 hover:text-gray-900 dark:hover:text-gray-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pinned Callacy card */}
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-red-700/30 bg-gradient-to-br from-red-50 via-white to-white p-5 shadow-sm dark:from-red-950/30 dark:via-gray-950 dark:to-gray-950 sm:p-6">
              <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-red-600 to-red-800" />
              <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr_1fr_1.4fr] sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-extrabold tracking-tight">{callacyRow.name}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      <BadgeCheck className="h-3 w-3" /> You're here
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">{callacyRow.included}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Monthly</p>
                  <p className="mt-0.5 font-semibold tabular-nums">{callacyRow.monthly}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Annual</p>
                  <p className="mt-0.5 text-xl font-extrabold tabular-nums text-red-800 dark:text-red-400">
                    {callacyRow.annual}
                  </p>
                </div>
                <p className="text-xs font-medium text-gray-500">{callacyRow.note}</p>
              </div>
            </div>

            {/* Table */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="bg-gray-50 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:bg-gray-950">
                      <th className="px-5 py-3.5">Service</th>
                      <th className="px-5 py-3.5">Monthly</th>
                      <th className="px-5 py-3.5">Annual</th>
                      <th className="px-5 py-3.5">How Callacy compares</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-900">
                    {rows.map((row) => (
                      <tr key={row.name} className="group transition-colors hover:bg-gray-50/70 dark:hover:bg-gray-900/40">
                        <td className="px-5 py-4 align-top">
                          <a
                            href={row.source}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="inline-flex items-center gap-1 font-semibold transition-colors hover:text-red-700"
                          >
                            {row.name}
                            <ExternalLink className="h-3 w-3 text-gray-300 transition-colors group-hover:text-red-700" />
                          </a>
                          <span className="mt-1 block max-w-xs text-[11px] leading-relaxed text-gray-500">
                            {row.included}
                          </span>
                          {row.caveat && (
                            <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-950/30 dark:text-amber-500">
                              <AlertTriangle className="h-3 w-3 shrink-0" />
                              {row.caveat}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top text-sm tabular-nums text-gray-700 dark:text-gray-300">
                          {row.monthly}
                        </td>
                        <td className="px-5 py-4 align-top text-sm font-semibold tabular-nums text-gray-900 dark:text-gray-200">
                          {row.annual}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <VerdictPill row={row} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-5 max-w-4xl text-[11px] leading-relaxed text-gray-400">
              Pricing collected from each provider's public pricing page in July 2026. Where a provider does not
              publish rates (Avoca, Numa, Nexa), figures reflect indexed third-party reporting and are shown as
              ranges. Annual figures are monthly × 12 unless an annual rate is published. Providers change plans
              frequently — verify before purchasing. All trademarks belong to their respective owners.
            </p>
          </div>
        </section>

        {/* ================= DETAILED COMPARISONS ================= */}
        <section className="border-y border-gray-100 bg-gray-50/70 px-4 py-24 dark:border-gray-900 dark:bg-gray-950">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Detailed comparisons</h2>
            <p className="mt-3 max-w-xl text-sm text-gray-600 dark:text-gray-400">
              Full breakdowns of pricing, features, and buyer fit for the services we get asked about most.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {comparisonCards.map((card) => (
                <Link
                  key={card.competitor}
                  href={card.href}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-xl hover:shadow-gray-200/50 dark:border-gray-800 dark:bg-black dark:hover:border-red-900 dark:hover:shadow-none sm:p-7"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="rounded-md bg-gray-950 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white dark:bg-white dark:text-black">
                        Callacy
                      </span>
                      <span className="text-[10px] font-bold uppercase text-gray-400">vs</span>
                      <span className="text-sm font-bold">{card.competitor}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-gray-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-700" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight">Callacy vs {card.competitor}</h3>
                  <p className="mt-1.5 text-xs font-semibold text-red-700 dark:text-red-500">{card.tagline}</p>
                  <p className="mt-4 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-400">{card.description}</p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-gray-200">
                    Read full comparison
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= HEAD-TO-HEAD ================= */}
        <section className="px-4 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400">
                <Scale className="h-5 w-5" />
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Head-to-Head Competitor{" "}
                <span className="bg-gradient-to-r from-red-700 to-rose-500 bg-clip-text italic text-transparent">
                  Comparisons
                </span>
              </h2>
            </div>
            <p className="mt-3 max-w-xl text-sm text-gray-600 dark:text-gray-400">
              Compare any two AI phone answering services side by side. See pricing, features,
              strengths, and weaknesses for every combination.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {HEAD_TO_HEAD_PAIRS.map(([a, b]) => {
                const href = HEAD_TO_HEAD_LINKS[pairKey(a, b)];
                const cls =
                  "group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-xl hover:shadow-gray-200/50 dark:border-gray-800 dark:bg-black dark:hover:border-red-900 dark:hover:shadow-none sm:p-7";
                const inner = (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="rounded-md bg-gray-950 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white dark:bg-white dark:text-black">
                          {a}
                        </span>
                        <span className="text-[10px] font-bold uppercase text-gray-400">vs</span>
                        <span className="text-sm font-bold">{b}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-gray-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-700" />
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight">{a} vs {b}</h3>
                    <p className="mt-1.5 text-xs font-semibold text-red-700 dark:text-red-500">
                      {pairTagline(a, b)}
                    </p>
                    <p className="mt-4 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                      {pairDescription(a, b)}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-gray-200">
                      Read full comparison
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </>
                );

                return href ? (
                  <Link key={`${a}-${b}`} href={href} className={`${cls} cursor-pointer`}>
                    {inner}
                  </Link>
                ) : (
                  <div key={`${a}-${b}`} className={cls}>
                    {inner}
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-[11px] text-gray-400">
              {HEAD_TO_HEAD_PAIRS.length} combinations across {HEAD_TO_HEAD.length} services.
              All trademarks belong to their respective owners.
            </p>
          </div>
        </section>

        {/* ================= VS HIRING ================= */}
        <section className="relative overflow-hidden px-4 py-24 sm:py-28">
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[300px] w-[700px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(185,28,28,0.06),transparent_70%)]" />
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-bold text-gray-600 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-400">
                <Users className="h-3.5 w-3.5" /> The real alternative
              </span>
              <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                <span className="text-emerald-600 dark:text-emerald-500">$890</span> a year
                <span className="mt-1 block text-gray-400">vs.</span>
                <span className="text-red-700 dark:text-red-500">$45,000+</span> for a front desk
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 dark:text-gray-400">
                Callacy isn't the cheapest AI tool on this page — but against the thing it actually replaces, the
                maths isn't close.
              </p>
            </div>

            <div className="mt-14 grid items-center gap-5 lg:grid-cols-3">
              {hiringColumns.map((col) => {
                const good = col.tone === "good";
                return (
                  <div
                    key={col.title}
                    className={`relative rounded-3xl border p-7 transition-all sm:p-8 ${
                      good
                        ? "border-emerald-500/30 bg-white shadow-2xl shadow-emerald-600/10 ring-1 ring-emerald-500/20 dark:bg-gray-950 lg:scale-[1.04]"
                        : "border-gray-200 bg-gray-50/60 dark:border-gray-800 dark:bg-gray-950/40"
                    }`}
                  >
                    {good && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                        Best value
                      </span>
                    )}

                    <h3 className="text-sm font-bold text-gray-500">{col.title}</h3>

                    <p
                      className={`mt-3 text-4xl font-extrabold tracking-tight tabular-nums ${
                        good ? "text-emerald-600 dark:text-emerald-500" : "text-gray-900 dark:text-gray-200"
                      }`}
                    >
                      {col.price}
                      <span className="text-sm font-bold text-gray-400">{col.period}</span>
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-gray-500">{col.blurb}</p>

                    <ul className="mt-7 space-y-3 border-t border-gray-200/70 pt-6 dark:border-gray-800">
                      {col.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-xs leading-relaxed text-gray-700 dark:text-gray-300">
                          {good ? (
                            <Check className="mt-px h-4 w-4 shrink-0 text-emerald-600" />
                          ) : (
                            <X className="mt-px h-4 w-4 shrink-0 text-gray-400" />
                          )}
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <p className="mt-12 text-center text-sm font-semibold text-gray-600 dark:text-gray-400">
              Save <span className="font-extrabold text-gray-900 dark:text-white">$44,000+</span> a year versus hiring
              in-house. One captured job can pay for Callacy for a year.
            </p>
          </div>
        </section>

        {/* ================= ALTERNATIVES DIRECTORY ================= */}
        <section className="border-t border-gray-100 px-4 py-24 dark:border-gray-900">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700 dark:text-red-500">
                Competitor directory
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Looking for a specific alternative?
              </h2>
              <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
                Pick any answering service or voice platform below to see how it prices up against Callacy — and where
                it genuinely wins.
              </p>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {priceRows.map((row) => {
                const label = row.shortName ?? row.name;
                // Cards read "<name> Alternative", so a dedicated
                // /alternative/:slug page wins when one is published.
                const altHref = row.alternativeSlug ? `/alternative/${row.alternativeSlug}` : undefined;
                const href = altHref ?? row.comparisonHref ?? "#price-comparison";
                const hasPage = Boolean(altHref ?? row.comparisonHref);

                const inner = (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-bold tracking-tight">{label} Alternative</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-700" />
                    </div>
                    <p
                      className={`mt-2 text-[11px] font-semibold leading-relaxed ${
                        row.tone === "save"
                          ? "text-emerald-600 dark:text-emerald-500"
                          : "text-gray-500 dark:text-gray-500"
                      }`}
                    >
                      {row.tone === "save" ? row.verdict : `From ${row.monthly}`}
                    </p>
                    <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-gray-400">
                      {hasPage ? "Full comparison" : "See pricing breakdown"}
                    </p>
                  </>
                );

                const className =
                  "group rounded-xl border border-gray-200 bg-white p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-950 dark:hover:border-red-900";

                return hasPage ? (
                  <Link key={row.name} href={href} className={className}>
                    {inner}
                  </Link>
                ) : (
                  <a key={row.name} href={href} className={className}>
                    {inner}
                  </a>
                );
              })}
            </div>

            <p className="mt-8 text-center text-[11px] text-gray-400">
              Don't see your provider? <Link href={contactHref} className="font-semibold text-red-700 hover:underline dark:text-red-500">Ask us</Link> and we'll price it against your actual call volume.
            </p>
          </div>
        </section>

        {/* ================= WHY CALLACY ================= */}
        <section className="border-t border-gray-100 bg-gray-50/70 px-4 py-24 dark:border-gray-900 dark:bg-gray-950">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Why choose Callacy?</h2>
            <p className="mt-3 max-w-xl text-sm text-gray-600 dark:text-gray-400">
              Plenty of tools will answer your phone. The difference is what happens in the ninety seconds after.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {whyCallacy.map((item, index) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition hover:border-gray-300 dark:border-gray-800 dark:bg-black"
                >
                  <span className="absolute right-5 top-5 text-4xl font-extrabold tabular-nums text-gray-100 transition-colors group-hover:text-red-100 dark:text-gray-900 dark:group-hover:text-red-950">
                    0{index + 1}
                  </span>
                  <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-500">
                    <Check className="h-4 w-4" />
                  </div>
                  <h3 className="relative mt-5 text-lg font-bold tracking-tight">{item.title}</h3>
                  <p className="relative mt-2 max-w-sm text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Final CTA */}
            <div className="relative mt-8 overflow-hidden rounded-3xl border border-gray-800 bg-gray-950 p-8 sm:p-12">
              <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(185,28,28,0.35),transparent_70%)]" />
              <div className="relative flex flex-col items-center gap-7 text-center sm:flex-row sm:justify-between sm:text-left">
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Still comparing?</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-gray-400">
                    Hear the voice before you commit to anything. Setup takes about fifteen minutes, and you keep your
                    existing number.
                  </p>
                </div>
                <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                  <Link
                    href={`${prefix}/pricing`}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-red-600"
                  >
                    Start free trial
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={contactHref}
                    className="inline-flex items-center justify-center rounded-xl border border-gray-700 px-7 py-3.5 text-sm font-semibold text-gray-200 transition hover:bg-gray-900"
                  >
                    Book a demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
}
