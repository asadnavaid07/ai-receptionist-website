import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import {
  ArrowRight, Hash, Search,
  FileText, Voicemail, ClipboardCheck, Calendar, Zap, Moon, Phone, Heart,
  TrendingUp, DollarSign, type LucideIcon,
  UserPlus, Headphones, Clock, Users, ShieldAlert, Star, CalendarClock,
  Tag, MessageSquare, ArrowUpRight,
  BookOpen,
} from "lucide-react";
import { useSEO } from "@/lib/seo";
import { blogPosts, categories } from "@/data/blog-posts";
import { INDUSTRY_GUIDE_LIST } from "@/data/industry-guides";
import { CARD_TINTS, DirectoryCard } from "@/components/resources/directory-card";

/**
 * Resource catalog cards for the Callacy Index hub.
 *
 * `group` drives the filter tabs. `href` points at the closest real content —
 * mostly the Phone Resources section (#phone-resources), the actual home for
 * scripts/checklists/guides — so no card dead-ends.
 */
const RESOURCE_GROUPS = ["Scripts & Voice", "Operations", "Growth"] as const;
type ResourceGroup = (typeof RESOURCE_GROUPS)[number];

const RESOURCE_CATALOGS: {
  name: string; description: string; icon: LucideIcon; group: ResourceGroup; href: string;
}[] = [
  { name: "Phone Scripts", description: "Ready-to-use call scripts for every scenario", icon: FileText, group: "Scripts & Voice", href: "/resources#phone-resources" },
  { name: "Voicemail Greetings", description: "Professional voicemail scripts that set expectations", icon: Voicemail, group: "Scripts & Voice", href: "/resources#phone-resources" },
  { name: "Phone Etiquette", description: "Make great first impressions on every call", icon: Heart, group: "Scripts & Voice", href: "/resources#phone-resources" },
  { name: "Pricing Inquiry Scripts", description: "Handle price-shoppers without losing the booking", icon: Tag, group: "Scripts & Voice", href: "/resources#phone-resources" },
  { name: "Complaint Handling Scripts", description: "De-escalate and resolve unhappy callers", icon: MessageSquare, group: "Scripts & Voice", href: "/resources#phone-resources" },
  { name: "Communication Checklists", description: "Step-by-step customer communication guides", icon: ClipboardCheck, group: "Operations", href: "/resources#phone-resources" },
  { name: "Scheduling Tips", description: "Smart appointment scheduling strategies", icon: Calendar, group: "Operations", href: "/blog/best-ai-scheduling-assistant-software" },
  { name: "After-Hours Guide", description: "Handle calls outside business hours effectively", icon: Moon, group: "Operations", href: "/blog/2am-missed-calls-no-answer" },
  { name: "Phone Setup Guide", description: "Configure your business phone system right", icon: Phone, group: "Operations", href: "/blog/how-to-set-up-ai-call-center" },
  { name: "Seasonal Call Guide", description: "Prepare for seasonal call volume spikes", icon: TrendingUp, group: "Operations", href: "/resources#phone-resources" },
  { name: "Customer Onboarding Checklist", description: "Turn new callers into loyal customers", icon: UserPlus, group: "Operations", href: "/resources#phone-resources" },
  { name: "Call Handling Best Practices", description: "Answer, route and log every call the right way", icon: Headphones, group: "Operations", href: "/blog/phone-answering-mistakes-small-businesses" },
  { name: "Business Hours Optimization", description: "Set the hours that capture the most business", icon: Clock, group: "Operations", href: "/resources#phone-resources" },
  { name: "Emergency Call Protocol", description: "Triage and dispatch urgent calls fast", icon: ShieldAlert, group: "Operations", href: "/blog/setup-24-7-after-hours-call-dispatching-locksmith" },
  { name: "Lead Response Templates", description: "Follow-up templates that close more jobs", icon: Zap, group: "Growth", href: "/solutions/ai-lead-qualification" },
  { name: "Missed Call Cost Analysis", description: "See what unanswered calls really cost you", icon: DollarSign, group: "Growth", href: "/blog/2am-missed-calls-no-answer" },
  { name: "Client Retention Scripts", description: "Keep customers coming back call after call", icon: Users, group: "Growth", href: "/resources#phone-resources" },
  { name: "Review & Referral Scripts", description: "Ask for reviews and referrals at the right moment", icon: Star, group: "Growth", href: "/resources#phone-resources" },
  { name: "No-Show Follow-Up Templates", description: "Win back missed appointments automatically", icon: CalendarClock, group: "Growth", href: "/blog/best-ai-scheduling-assistant-software" },
  { name: "Upselling & Cross-Selling Guide", description: "Grow ticket size on every inbound call", icon: ArrowUpRight, group: "Growth", href: "/solutions/ai-lead-qualification" },
];

const INDUSTRY_COUNT = INDUSTRY_GUIDE_LIST.length;

/**
 * Industry facet over the blog.
 *
 * Each group lists the posts covering that line of work. Posts keep their own
 * `category` and still appear in the content-type sections below — this is a
 * second way to browse the same articles, not a recategorisation. Slugs are
 * validated against `blogPosts` at render, so a typo drops the card rather
 * than crashing the page.
 */
const INDUSTRY_POST_GROUPS: { name: string; slugs: string[] }[] = [
  {
    name: "Trades & Services",
    slugs: [
      "/blog/ai-receptionist-plumbing-businesses-san-francisco",
      "/blog/automate-plumbing-answering-service-emergency-calls",
      "/blog/after-hours-lead-capture-system-plumbers",
      "/blog/ai-voice-receptionist-for-hvac-in-2026",
      "/blog/ai-voice-receptionist-hvac-shops",
      "/blog/hvac-ai-scheduling-systems-2026",
      "/blog/setup-24-7-after-hours-call-dispatching-locksmith",
      "/blog/best-ai-receptionist-auto-locksmiths-vehicle-lockouts",
      "/blog/automated-vehicle-lockout-dispatch-ai",
      "/blog/best-ai-answering-for-home-service",
    ],
  },
  {
    name: "Automotive",
    slugs: [
      "/blog/future-of-ai-automotive-repair-shop",
      "/blog/ai-auto-shop-receptionist",
      "/blog/ai-receptionist-cost-automotive-repair-shop",
    ],
  },
  {
    name: "Medical & Wellness",
    slugs: [
      "/blog/best-virtual-receptionists-dental-offices",
      "/blog/best-ai-receptionist-dental-clinics",
      "/blog/ai-voice-receptionist-veterinary-client-service",
      "/blog/ai-voice-receptionist-veterinary-clinics",
      "/blog/healthcare-automation-improve-systems",
      "/blog/handle-missed-calls-with-patients",
      "/blog/best-ai-appointment-booking-healthcare",
    ],
  },
  {
    name: "Professional Services",
    slugs: [
      "/blog/ai-receptionist-real-estate-business",
      "/blog/best-ai-receptionist-for-law-firms",
      "/blog/legal-answering-service-cost",
    ],
  },
];


/** Anchor id for a section heading. Must stay in sync with the hrefs in the
 *  header's Resources dropdown (public-header.tsx). */
const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const TABS = ["All Resources", ...RESOURCE_GROUPS] as const;
type Tab = (typeof TABS)[number];

export default function Blog() {
  useSEO({
    title: "Business Phone Resources & AI Receptionist Guides | Callacy",
    description:
      "Explore Callacy's phone-resource hub — call handling guides, industry playbooks, and platform comparisons for businesses that never want to miss a call.",
    canonical: "https://callacy.com/resources",
  });

  const [tab, setTab] = useState<Tab>("All Resources");
  const [query, setQuery] = useState("");

  // Sections follow the order of `categories`; "All" is not a section and
  // "Area Codes" links out rather than tagging posts. "Industry Guides" is
  // superseded by the industry facet above. Categories with no posts yet
  // (Glossary, Partner Program, For AI Agents) drop out here.
  // Newest first everywhere, using the publish date each post's page declares.
  const byNewest = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);
  const postsByDate = [...blogPosts].sort(byNewest);

  const sections = categories
    .filter((cat) => !["All", "Area Codes", "Industry Guides"].includes(cat.name))
    .map((cat) => ({ ...cat, posts: postsByDate.filter((p) => p.category === cat.name) }))
    .filter((section) => section.posts.length > 0);

  const postsBySlug = new Map(blogPosts.map((p) => [p.slug, p]));
  const industryGroups = INDUSTRY_POST_GROUPS.map((group) => ({
    name: group.name,
    posts: group.slugs.flatMap((slug) => postsBySlug.get(slug) ?? []).sort(byNewest),
  })).filter((group) => group.posts.length > 0);

  const q = query.trim().toLowerCase();
  const visibleCatalogs = RESOURCE_CATALOGS.filter((c) => {
    const groupOk = tab === "All Resources" || c.group === tab;
    const queryOk =
      q === "" ||
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q);
    return groupOk && queryOk;
  });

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
          <div className="relative isolate text-center">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute left-1/2 -top-24 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute left-1/3 top-0 h-64 w-64 rounded-full bg-rose-500/10 blur-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative mx-auto max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Phone Resources
                </span>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Business Phone Resources
               
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Master call flow routing, VoIP architectures, and conversational AI prompt
                training guides. Answering 100% of calls, 24/7, with zero operational friction.
              </p>
            </motion.div>
          </div>

          {/* ── Callacy Index hub ──────────────────────────────────────────── */}
          <section className="mt-16 rounded-3xl border border-border/60 bg-card/40 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex rounded-full border border-primary/20 bg-primary/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Callacy Index
                </span>
                <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight">
                  Comprehensive Phone Resource Hub
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Explore playbooks, high-conversion frameworks, and step-by-step guides tuned
                  across {blogPosts.length} articles and every industry we serve.
                </p>
              </div>

              <label className="relative block w-full lg:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search all ${RESOURCE_CATALOGS.length} catalogs...`}
                  className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
              <div className="flex flex-wrap gap-2">
                {TABS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    aria-pressed={tab === t}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      tab === t
                        ? "bg-primary text-white shadow-sm"
                        : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                Showing {visibleCatalogs.length} of {RESOURCE_CATALOGS.length} categories
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {visibleCatalogs.map((c) => (
                <Link key={c.name} href={c.href}>
                  <div className="group flex cursor-pointer items-start gap-3.5 rounded-2xl border border-border/60 bg-background p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_16px_36px_-18px_rgba(15,23,42,0.3)]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted text-foreground/70 transition group-hover:bg-primary/10 group-hover:text-primary">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold tracking-tight">{c.name}</h3>
                        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-primary" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-primary/80">{c.description}</p>
                      
                    </div>
                  </div>
                </Link>
              ))}
              {visibleCatalogs.length === 0 && (
                <p className="col-span-full py-8 text-center text-sm text-muted-foreground">
                  No categories match “{query}”.
                </p>
              )}
            </div>
          </section>

          {/* ── Industry facet ─────────────────────────────────────────────── */}
          {/* The Resources menu's single "Industry Guides" entry lands here,
              at the head of the industry groups. */}
          <section id="industry-guides" className="mt-20 scroll-mt-28">
            <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">Industry Guides</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Written for how calls actually arrive in your line of work.
            </p>

            {industryGroups.map((group) => (
              <div key={group.name} className="mt-10">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{group.name}</h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.posts.map((post, i) => (
                    <DirectoryCard
                      key={post.slug}
                      href={post.slug}
                      icon={post.icon}
                      title={post.title}
                      description={post.excerpt}
                      meta={`${post.readTime} read`}
                      tint={CARD_TINTS[i % CARD_TINTS.length]}
                      headingClass="text-sm font-semibold leading-snug tracking-tight line-clamp-2"
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>

{/* ── Category sections ──────────────────────────────────────────── */}
          {sections.map((section) => (
            <section
              key={section.name}
              id={section.name.toLowerCase().replace(/\s+/g, "-")}
              className="mt-20 scroll-mt-28"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <section.icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">{section.name}</h2>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </div>
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                  {section.posts.length} articles
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {section.posts.map((post, i) => (
                  <DirectoryCard
                    key={post.slug}
                    href={post.slug}
                    icon={post.icon}
                    title={post.title}
                    description={post.excerpt}
                    meta={`${post.readTime} read`}
                    tint={CARD_TINTS[i % CARD_TINTS.length]}
                    headingClass="text-sm font-semibold leading-snug tracking-tight line-clamp-2"
                  />
                ))}
              </div>
            </section>
          ))}

{/* ── Area codes: a directory link-out, not a post category ───────── */}
         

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
              <Link href="/docs">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 bg-white/20 !text-black backdrop-blur-sm hover:bg-white/30"
                >
                  View Documentation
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
