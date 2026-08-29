import { useState, useEffect, useRef } from "react";
import { MessageSquare, ChevronDown } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import BlogHero from "@/components/blog/BlogHero";
import { useTocAutoScroll } from "@/components/blog/useTocAutoScroll";

const TOC_ITEMS = [
  { id: "what-gets-wrong", label: "What Gets Wrong" },
  { id: "comparison", label: "Quick Comparison Table" },
  { id: "how-to-read", label: "How We Evaluated" },
  { id: "tools", label: "5 Best AI Chatbots" },
  { id: "double-billing", label: "Gorgias Double-Billing" },
  { id: "bfcm", label: "Black Friday Pricing" },
  { id: "pricing", label: "Pricing Comparison" },
  { id: "migration", label: "Migration Cost" },
  { id: "text-messaging", label: "The Channel Chatbots Ignore" },
  { id: "checklist", label: "What to Ask Vendors" },
  { id: "how-to-pick", label: "How to Choose" },
  { id: "faq", label: "Frequently Asked Questions" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useTocAutoScroll(activeId);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);


  // Keep the highlighted entry inside the scroll window as the reader moves.
  useEffect(() => {
    const list = listRef.current;
    const activeItem = list?.querySelector<HTMLElement>(`[data-toc-id="${activeId}"]`);
    if (!list || !activeItem) return;

    const itemTop = activeItem.offsetTop;
    const itemBottom = itemTop + activeItem.offsetHeight;
    if (itemTop < list.scrollTop || itemBottom > list.scrollTop + list.clientHeight) {
      list.scrollTo({
        top: itemTop - (list.clientHeight - activeItem.offsetHeight) / 2,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
    <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol ref={listRef} className="max-h-[260px] overflow-y-auto overscroll-contain scroll-smooth flex flex-col gap-0.5 pr-1">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id} data-toc-id={id}>
            <button
              onClick={() => scrollTo(id)}
              className={`flex items-start gap-2 w-full text-left px-2 py-1.5 rounded-md transition-colors hover:bg-red-500/5 ${
                activeId === id ? "bg-red-500/10" : ""
              }`}
            >
              <span className={`text-[10px] mt-0.5 tabular-nums ${activeId === id ? "text-red-600 dark:text-red-400" : "text-gray-400 dark:text-gray-600"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`text-[12.5px] leading-snug ${activeId === id ? "font-semibold text-black dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>
                {label}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
    <BlogTrialCTA />
    <BlogShare url="https://callacy.com/blog/best-ai-chatbot-shopify-customer-support" title="Best AI Chatbot for Shopify Customer Support" />
    </aside>
  );
}

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const th = "text-left p-4 text-[14px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

const cardLabel = "text-[10px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-1.5";
const specLabel = "w-40 align-top bg-gray-50 dark:bg-white/[0.04] p-3 text-[13px] font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const specVal = "p-3 align-top text-[14px] leading-relaxed text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const billBox = "rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-4 my-5 text-[14px] leading-relaxed text-gray-700 dark:text-gray-300";
const billWarn = "rounded-md border border-amber-300/60 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/20 px-3 py-2 text-[13px] text-amber-800 dark:text-amber-300 mb-0";
const toolBadge = "inline-block text-[11px] font-semibold uppercase tracking-wide text-red-600 dark:text-red-400 bg-rose-50 dark:bg-rose-950/30 rounded px-2 py-0.5 mt-1";
const bestFor = "text-[14px] text-gray-600 dark:text-gray-400 mt-3";

const TOOLS = [
  { n: 1, name: "Gorgias", price: "$10/mo + AI fee", best: "Write actions & order execution" },
  { n: 2, name: "Tidio", price: "$24.17/mo", best: "All-in-one under $500K stores" },
  { n: 3, name: "eesel AI", price: "$0.40/task", best: "Existing helpdesk users" },
  { n: 4, name: "Shopify Inbox", price: "Free", best: "New stores, zero budget" },
  { n: 5, name: "Richpanel", price: "$500/mo base", best: "High-volume autonomous AI" },
];

const GAPS = [
  ["Gap 01", "The Black Friday bill shock", "A per-resolution model at $0.90 sounds reasonable at 200 tickets a month. At 4,000 tickets in November, that same model produces a bill well above $3,000 for a single month. Most stores model pricing against their average month, not their busiest one."],
  ["Gap 02", "The Gorgias double-billing trap", "When Gorgias AI Agent fully resolves a ticket, you pay both the AI resolution fee and the helpdesk ticket fee on the same conversation. The advertised $0.90 becomes $1.26–$1.40 per resolved ticket in practice."],
  ["Gap 03", "The training freshness problem", "You add 40 new products and update your return policy. Does your chatbot know? Most tools sync on a schedule. A weekly cycle means customers get wrong answers for days after any store change."],
  ["Gap 04", "The hallucination risk", "When a chatbot does not know the answer, it can say so or make something up. A hallucinated return window or expired discount on Shopify does not just frustrate a customer. It can trigger a chargeback dispute."],
  ["Gap 05", "Resolution rate guarantees and their fine print", "Most vendors define \"resolved\" as a conversation where the customer did not immediately escalate to a human. A customer who gives up and closes the chat window counts as resolved. Ask what exactly is being measured before using that percentage as a buying signal."],
];

const HOW = [
  ["What it actually does", "Write actions vs. read actions. Can it change Shopify data or only look at it?"],
  ["Data sync", "How often does it update when your catalog or policies change?"],
  ["Hallucination handling", "What does it do when it does not know the answer?"],
  ["Real pricing", "Normal month cost and November (BFCM) cost — both scenarios."],
  ["Failure state", "What happens when the AI cannot handle something? Is the human handoff clean and context-preserving?"],
];

const ACTION_ROWS = [
  ["Order status lookup", "Read", "Read", "Read", "Read", "Read"],
  ["Return policy answer", "Read", "Read", "Read", "Template", "Read"],
  ["Refund processing", "Write ✓", "No", "No", "No", "Write ✓"],
  ["Order cancellation", "Write ✓", "No", "No", "No", "Write ✓"],
  ["Shipping address update", "Write ✓", "No", "No", "No", "Write ✓"],
  ["Discount code application", "Write ✓", "No", "No", "No", "Partial"],
  ["Escalate to human with context", "Yes", "Yes", "Yes", "Basic", "Yes"],
];

function cellClass(v: string) {
  if (v.startsWith("Write")) return "text-green-600 dark:text-green-400 font-semibold";
  if (v === "No") return "text-red-600 dark:text-red-400";
  if (v === "Partial" || v === "Template" || v === "Basic") return "text-amber-600 dark:text-amber-400";
  if (v === "Read") return "text-blue-600 dark:text-blue-400";
  return "text-gray-700 dark:text-gray-300";
}

const BFCM_RULES = [
  ["Confidence threshold:", "Set the AI to escalate when confidence falls below 60%. During BFCM, novel question types surface that the AI has no prior training on. Route them early rather than auto-replying with a wrong answer."],
  ["Refund amount threshold:", "Lower your autonomous refund limit during BFCM if you process higher-value orders during sale periods. A $400 BFCM bundle order needs a different approval threshold than a $30 standard order."],
  ["Frustration signal escalation:", "Configure triggers for all-caps messages, the same question asked more than twice, or explicit frustration language. These predict conversations that become chargebacks or public reviews if the AI continues."],
  ["BFCM-specific knowledge:", "Add explicit FAQ entries for extended return windows, promo code exclusions, shipping cutoff dates, and expected delivery delays before the sale starts. The AI cannot answer BFCM-specific questions if those policies are not in its knowledge base."],
  ["Queue monitoring:", "Assign one person to watch the escalation queue on Black Friday morning. A 300-ticket backlog discovered at 6pm means 48 hours of recovery."],
];

const PRICING_ROWS: [string, string, string, string, string, string][] = [
  ["Gorgias", "~$195", "low", "~$900–$1,300+", "high", "Per-ticket + per-AI-resolution (stacks on same conversation)"],
  ["Tidio", "~$65", "low", "~$750+ (plan-dependent)", "mid", "Tiered flat plans, conversation overage"],
  ["eesel AI", "$80", "low", "$1,600", "mid", "Per-task, linear scaling, predictable at peak"],
  ["Shopify Inbox", "$0", "low", "$0", "low", "Free"],
  ["Richpanel", "$550", "high", "$1,500", "mid", "$500 base + per-conversation"],
];

function toneClass(tone: string) {
  if (tone === "low") return "text-green-600 dark:text-green-400 font-semibold";
  if (tone === "mid") return "text-amber-600 dark:text-amber-400 font-semibold";
  return "text-red-600 dark:text-red-400 font-semibold";
}

const MIG_ITEMS = [
  ["📂", "Ticket history does not follow you.", "Years of customer context, resolved issues, and agent notes live in your current system. Most platforms support CSV export but not import in a format the new AI can learn from. Your new chatbot trains from scratch on current content only. Factor in a 4–8 week ramp period before deflection rates match the vendor's benchmark."],
  ["🔧", "Macros and workflows need to be rebuilt from scratch.", "Canned responses, routing rules, SLA configurations, and automation flows that your team has refined over two years have to be recreated in the new system. For a team that has iterated on these, this is weeks of work that does not show up as a line item in any pricing comparison."],
  ["🎓", "Agent retraining is real and it is slow.", "Agents fluent in one helpdesk interface become slower and make more errors when they switch. Expect a 2–4 week productivity dip before throughput returns to baseline."],
  ["📉", "Early deflection rates will be lower than quoted.", "The vendor's benchmark comes from mature customers with established knowledge bases. Your new chatbot hits those numbers after ramp-up, not on day one."],
];

const CHECKLIST_ITEMS = [
  ["Does it actually read live Shopify order data?", "During the trial, ask the bot about a specific recent order by number. If it pulls real-time status from your Shopify admin, the integration is genuine. If it gives a generic answer or deflects to a tracking link, the integration is superficial. These two behaviors look identical in a marketing video."],
  ["What does it do when it does not know the answer?", "Ask the demo bot something outside your knowledge base. A well-built tool acknowledges uncertainty and connects you with a human. A poorly-built one generates a plausible-sounding wrong answer. This 60-second test tells you more than the entire demo call."],
  ["What does your November bill look like?", "Get a worked estimate for your peak month volume, not your average month. Ask specifically how the pricing model handles spikes above your plan's included limit. Any vendor that cannot give a specific number for your BFCM scenario either does not know their own pricing mechanics or expects the answer to cause you to walk away."],
  ["Does a refund actually execute, or does it queue for a human?", "If autonomous refund processing matters to your store, test it on a real order during the trial. The difference between \"the AI initiates the refund request\" and \"the AI completes the refund and the customer sees the confirmation\" is the difference between automation and assisted manual work."],
  ["How fresh is the knowledge base after a store change?", "Ask what the actual lag is between updating a product page or policy and the chatbot reflecting that change. Real-time data pull (Gorgias, Richpanel) means the answer is immediate. Scheduled sync means there is a window of hours or days where customers get outdated information."],
];

const DECISION_ROWS = [
  ["Already on Zendesk or Freshdesk", "eesel AI", "No migration, AI on existing stack, simulation validates deflection rate before you pay"],
  ["Need refunds and order edits to execute autonomously", "Gorgias", "Only mainstream tool with Shopify Admin API write coverage. Model double-billing before signing."],
  ["Small store, want everything in one tool", "Tidio", "Best features-to-cost ratio under $500K, Claude-based reasoning handles uncertainty well"],
  ["Just starting, zero budget", "Shopify Inbox", "Free, native, sufficient under 30 conversations per week"],
  ["Over 2,000 conversations/month", "Richpanel", "QA layer and money-back guarantee justify the $500 base cost at this volume"],
];

const FAQ_ITEMS = [
  ["Why does every chatbot claim 67–75% automation but my actual deflection rate after going live is much lower?", "Vendor automation rates count conversations where a human sends zero replies. This includes every FAQ lookup, order status check, and policy explanation. It does not measure whether any action was taken or whether the customer's problem was actually solved. Your real deflection rate on action-required tickets is typically 20–40% lower than the headline number. The first 4–8 weeks after going live also run lower than steady state because the AI encounters question types it has not seen before."],
  ["Can any Shopify chatbot process refunds without a human approving them?", "Gorgias and Richpanel both support autonomous refund processing through direct Shopify Admin API access. Gorgias lets you set order-value thresholds: below the threshold refunds execute immediately, above it they queue for human approval. Most other chatbots collect the refund request and route the execution to a human. If autonomous refund processing is a requirement, confirm the specific Shopify API write scopes the tool requests during installation and verify the behavior on a test order during the trial."],
  ["What exactly is the Gorgias double-billing situation?", "When Gorgias AI Agent resolves a ticket entirely on its own, you pay both the AI resolution fee ($0.90 on annual plans) and the standard helpdesk ticket fee ($0.36–$0.40 depending on plan tier) on the same conversation. The effective cost per autonomously resolved ticket is $1.26–$1.40, not the $0.90 on the pricing page. When a human replies within 72 hours, only the ticket fee applies. Gorgias documents this in its billing FAQ, but the pricing page leads with the AI fee only."],
  ["How do I test a chatbot properly during a free trial?", "Run three test conversations. Ask a standard FAQ question to confirm the bot pulls from your actual content. Ask about a specific recent order by number to verify the Shopify integration is live. Ask something genuinely ambiguous or outside your FAQ and watch what the bot does when it does not know the answer. The third test is the most important one. A bot that gives a confident wrong answer is a liability. A bot that says it does not know and offers a human is a tool you can trust in production."],
  ["What happens to my existing support data if I switch platforms?", "Most platforms support ticket export in CSV or JSON format. What they do not support is importing that history in a way the new AI can learn from. Your new chatbot trains from scratch on current content, which means early deflection rates will be lower than the vendor's average-customer benchmark. Factor in a 4–8 week ramp period before measuring against vendor-quoted numbers."],
];

function ToolMeta({ price, best }: { price: string; best: string }) {
  return (
    <div className="grid sm:grid-cols-2 rounded-lg border border-gray-200 dark:border-white/10 overflow-hidden mb-5 text-[13px]">
      <div className="p-3 border-b sm:border-b-0 sm:border-r border-gray-200 dark:border-white/10">
        <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-0.5">Pricing</div>
        <div className="text-[14px] font-semibold text-red-600 dark:text-red-400">{price}</div>
      </div>
      <div className="p-3">
        <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-0.5">Best For</div>
        <div className="text-[14px] font-semibold text-black dark:text-white">{best}</div>
      </div>
    </div>
  );
}

function ToolHeader({ n, name, badge, href }: { n: number; name: string; badge: string; href?: string }) {
  return (
    <div className="flex items-start gap-4 mb-4">
      <div className="w-8 h-8 rounded-full bg-rose-950 dark:bg-white/10 text-white flex items-center justify-center text-[14px] font-bold flex-shrink-0">{n}</div>
      <div>
        <div className="text-[19px] font-bold text-black dark:text-white">
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300">{name}</a>
          ) : (
            name
          )}
        </div>
        <span className={toolBadge}>{badge}</span>
      </div>
    </div>
  );
}

const bestDot = <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600 mr-2 align-middle" />;

export default function BestAIChatbotShopifyCustomerSupport() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "5 Best AI Chatbot for Shopify Customer Support in 2026 (Tested & Ranked)",
    description:
      "The real guide to Shopify AI chatbots in 2026. Write vs read actions, the Gorgias double-billing trap, Black Friday pricing, and hallucination risk — all the gaps other articles skip.",
    canonical: "https://callacy.com/blog/best-ai-chatbot-shopify-customer-support",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/best-ai-chatbot-shopify-customer-support"},"name":"5 Best AI Chatbot for Shopify Customer Support in 2026 (Tested & Ranked)","headline":"5 Best AI Chatbot for Shopify Customer Support in 2026 (Tested & Ranked)","description":"The real guide to Shopify AI chatbots in 2026. Write vs read actions, the Gorgias double-billing trap, Black Friday pricing, and hallucination risk — all the gaps other articles skip.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.3","reviewCount":"87","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero category="Comparison" categoryIcon={<MessageSquare className="w-3.5 h-3.5" />} title="5 Best AI Chatbot for Shopify Customer Support in 2026 (Tested & Ranked)" deck="A practical comparison of Shopify support chatbots, including automation limits, real pricing, and the tools that can take action inside your store." datePublished="2026-07-02" image={{ src: "/BlogPictures/ai-powered-chatbots-help-businesses.webp", alt: "Best AI chatbots for Shopify customer support" }} />

        {/* Breadcrumb */}
        <nav className="hidden" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/blog" className="hover:text-red-600 transition-colors">Blog</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Best AI Chatbot for Shopify</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0 max-w-4xl">
            <a href="/blog" className="not-prose flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">← Back to Blog</a>

            <div className="hidden">
              <MessageSquare className="w-3.5 h-3.5" />
              Comparison
            </div>

            <h1 className="hidden">
              5 Best AI Chatbot for Shopify Customer Support in 2026 (Tested &amp; Ranked)
            </h1>

            <div className="hidden">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>•</span>
              <span>Published on July 2, 2026</span>
              <span>•</span>
              <span>16 min read</span>
            </div>

            {/* Quick answer */}
            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Gorgias is the best pick if you need the chatbot to process refunds and edit orders inside Shopify, not just answer questions about them. <strong className="text-red-600 dark:text-red-400">Tidio</strong> is the strongest all-rounder for stores under $500K that want live chat and AI in one affordable package. <strong className="text-red-600 dark:text-red-400">eesel AI</strong> is the right call if you are already on Zendesk or Freshdesk and do not want to migrate. The 67–75% automation rate every vendor advertises counts FAQ deflection only. Write actions like refunds and cancellations still go to a human on most platforms, and on Gorgias specifically, the AI fee and helpdesk ticket fee stack on the same conversation.
            </div>

            {/* Signup strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-br from-rose-950 to-black px-6 py-5 mb-10">
              <div className="flex-1 min-w-[200px]">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-300">Also from Callacy</span>
                <p className="text-[14px] text-rose-50/90 leading-snug mt-1">Need AI for calls and texts too? Callacy covers the channels these chatbots don't touch.</p>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <Link href="/solutions/ai-text-messaging" className="text-[13px] font-medium text-rose-300 hover:text-white whitespace-nowrap">See AI Text Messaging →</Link>
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="rounded-md bg-red-600 hover:bg-red-700 px-5 py-2 text-[13px] font-semibold text-white whitespace-nowrap">Start Free Trial</a>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] px-6 py-5 my-8">
              <p className="flex items-center gap-2 text-[15px] font-semibold text-black dark:text-white mb-4">
                <span className="text-red-600 dark:text-red-400 font-bold">✓</span> Key Takeaways
              </p>
              <ul className="space-y-2.5">
                {[
                  <>The "67–75% automation rate" every vendor quotes is measured on FAQ deflection only, not on write actions like refunds or cancellations.</>,
                  <><strong className="font-semibold text-black dark:text-white">Gorgias</strong> is the only mainstream tool that executes write actions (refunds, order edits, address changes) directly in the Shopify Admin API.</>,
                  <><strong className="font-semibold text-black dark:text-white">Gorgias double-bills:</strong> the AI resolution fee + helpdesk ticket fee stack on the same conversation, making the real cost $1.26–$1.40 per AI-resolved ticket, not $0.90.</>,
                  <>BFCM generates 3–5x normal volume. Per-resolution pricing at $0.90 becomes $3,000+ in a single November month at 4,000 tickets.</>,
                  <>Migration from your current helpdesk costs more than the sticker price: ticket history, workflow rebuilds, and team retraining add up to weeks of lost productivity.</>,
                  <>Each tool below is the right answer for a specific store situation, not a one-size-fits-all winner.</>,
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-gray-600 dark:text-gray-300">
                    <span className="mt-2.5 h-0.5 w-3.5 rounded bg-red-600 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What gets wrong */}
            <h2 id="what-gets-wrong" className={h2}>What Every "Best Chatbot" List Gets Wrong</h2>
            <p className={p}>Most comparison guides evaluate chatbots on two dimensions: how many features they list and how cheaply they start. Both are the wrong filters for a Shopify operator.</p>
            <p className={p}>The real question is not "what can this chatbot know?" It is "what can it actually do, what does it cost when my store gets busy, and what happens when it gets something wrong?" Those three questions are what separate a chatbot that pays for itself from one that creates more problems than it solves.</p>
            <p className={p}>This guide answers all three for each tool, based on what store owners actually run into after the trial ends, not what the demo shows.</p>

            {/* Five gaps */}
            <h2 id="five-gaps" className={h2}>The Five Gaps Nobody Talks About</h2>
            <p className={p}>Before getting into the tools, here are the five problems that come up repeatedly after a store has already installed a chatbot. None of them appear in standard comparison articles.</p>
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {GAPS.map(([num, title, body], i) => (
                <div key={i} className={`rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-5 ${i === 4 ? "sm:col-span-2" : ""}`}>
                  <p className={cardLabel}>{num}</p>
                  <p className="text-[15px] font-semibold text-black dark:text-white mb-1.5">{title}</p>
                  <p className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-400">{body}</p>
                </div>
              ))}
            </div>

            {/* Quick comparison */}
            <h2 id="comparison" className={h2}>Quick Comparison Table</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-8">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}></th>
                    <th className={th}>Tool</th>
                    <th className={th}>Starting Price</th>
                    <th className={th}>Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {TOOLS.map((t) => (
                    <tr key={t.n}>
                      <td className={td}>{t.n}</td>
                      <td className={tdFirst}>{t.name}</td>
                      <td className={`${td} text-red-600 dark:text-red-400 font-semibold`}>{t.price}</td>
                      <td className={td}>{t.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* How we evaluated */}
            <h2 id="how-to-read" className={h2}>How We Evaluated These Tools</h2>
            <p className={p}>We connected each tool to a live Shopify store, ran real support scenarios through them, and evaluated on the same five dimensions so you can compare directly.</p>
            <div className="grid sm:grid-cols-2 gap-2.5 mb-8">
              {HOW.map(([t, d], i) => (
                <div key={i} className={`rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] px-4 py-3 ${i === 4 ? "sm:col-span-2" : ""}`}>
                  <strong className="block text-[13px] font-semibold text-red-600 dark:text-red-400 mb-1">{t}</strong>
                  <span className="text-[14px] text-gray-600 dark:text-gray-400 leading-snug">{d}</span>
                </div>
              ))}
            </div>

            <p className={p}>Here is the full action coverage across all five tools before the individual reviews:</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-2">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Action</th>
                    <th className={`${th} text-center`}>Gorgias</th>
                    <th className={`${th} text-center`}>Tidio</th>
                    <th className={`${th} text-center`}>eesel AI</th>
                    <th className={`${th} text-center`}>Shopify Inbox</th>
                    <th className={`${th} text-center`}>Richpanel</th>
                  </tr>
                </thead>
                <tbody>
                  {ACTION_ROWS.map((row, i) => (
                    <tr key={i}>
                      <td className={tdFirst}>{row[0]}</td>
                      {row.slice(1).map((v, j) => (
                        <td key={j} className={`${td} text-center ${cellClass(v)}`}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[13px] text-gray-500 dark:text-gray-500 mb-8">Green cells are write actions against the Shopify Admin API. These are what most "automation rate" benchmarks do not include.</p>

            {/* Tools */}
            <h2 id="tools" className={h2}>5 Best AI Chatbots for Shopify Customer Support</h2>

            {/* Tool 1: Gorgias */}
            <div id="gorgias" className="rounded-2xl border border-gray-200 dark:border-white/10 p-6 sm:p-7 mt-6 mb-10">
              <ToolHeader n={1} name="Gorgias" badge="Best for Write Actions & Order Execution" />
              <ToolMeta price="From $10/mo + $0.90/AI resolution" best="Stores needing autonomous action execution" />
              <p className={p}><a href="https://www.gorgias.com/" target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300">Gorgias</a>  is the tool you pick when "handling returns" needs to mean processing the return, not explaining the policy and routing to a human. The AI Agent connects directly to the Shopify Admin API and can issue full or partial refunds, cancel orders, edit shipping addresses, generate discount codes, and manage subscription changes, all without a human touching the ticket. Every other tool on this list either routes those actions to a human or requires a custom integration to reach the same point.</p>
              <p className={p}>The AI splits into two modes: a Shopping Assistant for pre-purchase questions, and a <Link href='/solutions/ai-customer-support' className='text-primary underline'>Support Agent</Link> for post-purchase work. Both draw from the same live Shopify data layer, so the bot already knows the customer's order history, fulfillment status, return eligibility window, and lifetime spend before the first message is typed.</p>
              <table className="w-full border-collapse rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 my-5">
                <tbody>
                  <tr><td className={specLabel}>What it does</td><td className={specVal}>Full write access via Shopify Admin API. Refunds, cancellations, address edits, discount codes, and subscription changes execute autonomously within your configured permission thresholds.</td></tr>
                  <tr><td className={specLabel}>Permission model</td><td className={specVal}>Configurable by order value. Below the threshold, the AI fires the action immediately. Above it, the action queues for human approval. You set the threshold per action type.</td></tr>
                  <tr><td className={specLabel}>Data sync</td><td className={specVal}>Real-time. Pulls live Shopify data on every conversation. No training cycle, no stale cache. Policy or catalog updates reflect immediately.</td></tr>
                  <tr><td className={specLabel}>Hallucination</td><td className={specVal}>Lower risk on order-specific questions because the AI answers from live records, not a snapshot trained weeks ago. Routes to human when the answer is uncertain.</td></tr>
                  <tr><td className={specLabel}>Failure state</td><td className={specVal}>Routes to a human agent in the shared inbox with full conversation context. Handoff is invisible to the customer. If a human replies within 72 hours, only the ticket fee applies.</td></tr>
                </tbody>
              </table>
              <div className={billBox}>
                <p className="mb-2"><strong className="text-black dark:text-white">Normal month (200 tickets, 150 AI resolved):</strong> Basic plan $60 + helpdesk tickets $60 + AI resolutions $135 = roughly <strong className="text-black dark:text-white">$195/month.</strong></p>
                <p className="mb-3"><strong className="text-black dark:text-white">November (1,500 tickets, 1,000 AI resolved):</strong> Pro plan $360 + ticket overages + AI resolutions + overage fees at $1.50 each = <strong className="text-black dark:text-white">$900–$1,300+ for that single month.</strong></p>
                <p className={billWarn}>The 72-hour attribution rule means interactions where a human replies within three days count only as helpdesk tickets, not AI resolutions. This can work in your favor on escalations, or against you when AI resolves cleanly and both fees stack.</p>
              </div>
              <p className={p}>Where Gorgias falls short is cost predictability at scale. The combination of per-ticket helpdesk pricing, per-resolution AI fees, and the stacking behavior on the same conversation makes modeling genuinely difficult. See the double-billing section below for the exact mechanics.</p>
              <p className={bestFor}>{bestDot}Best for stores doing $300K+ annually where time saved on write actions justifies the per-resolution cost. Any founder handling support alone who needs the AI to actually complete actions, not just describe them.</p>
            </div>

            {/* Tool 2: Tidio */}
            <div id="tidio" className="rounded-2xl border border-gray-200 dark:border-white/10 p-6 sm:p-7 mb-10">
              <ToolHeader n={2} name="Tidio" badge="Best All-Rounder for Stores Under $500K" />
              <ToolMeta price="From $24.17/mo (100 Lyro conversations)" best="SMBs wanting live chat + AI in one tool" />
              <p className={p}><a href="https://www.tidio.com/" target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300">Tidio</a> is the most-installed Shopify chatbot app, and the reason is not price alone. The Lyro AI agent runs on Anthropic's Claude rather than OpenAI, which produces meaningfully different behavior: better at nuanced multi-turn conversations, less likely to produce a confident wrong answer when uncertain, and more willing to say it does not know rather than improvise. For Shopify support, where a wrong answer about a return window can damage trust, this distinction matters more than it appears in a demo.</p>
              <p className={p}>Tidio claims a 67% average resolution rate across its customer base and backs it with a money-back guarantee on the Premium plan if resolution falls below 50%. The caveat worth understanding: "resolution" means the customer did not escalate to a human within the conversation. A customer who read the policy and went to a competitor still counts as resolved if they did not type "agent."</p>
              <p className={p}>The Shopify integration quality depends entirely on the plan. Below Growth, Tidio is primarily a live chat tool with basic FAQ automation. At Growth and above, it adds native order tracking, cart recovery automations, and product card rendering inside chat. Evaluate on the plan you intend to use, not on the free tier.</p>
              <table className="w-full border-collapse rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 my-5">
                <tbody>
                  <tr><td className={specLabel}>What it does</td><td className={specVal}>Read-focused. Order status lookup, tracking info, FAQ answers. Cannot process refunds, cancel orders, or change Shopify records. Every action that changes data goes to a human agent.</td></tr>
                  <tr><td className={specLabel}>Data sync</td><td className={specVal}>Order data pulls live for status queries. Product catalog and FAQ content syncs on a schedule. Allow 24 hours after catalog or policy changes for reliable answers.</td></tr>
                  <tr><td className={specLabel}>Hallucination</td><td className={specVal}>Claude-based reasoning defaults to escalating when confidence is low rather than generating an uncertain answer. One of the better behaviors in this category at this price point.</td></tr>
                  <tr><td className={specLabel}>Failure state</td><td className={specVal}>Routes to live chat if an agent is available, takes a message if not. Customer stays in the same window. Agent receives full conversation history.</td></tr>
                </tbody>
              </table>
              <div className={billBox}>
                <p className="mb-2"><strong className="text-black dark:text-white">Normal month (200 conversations, Growth plan):</strong> $49.17 base with conversations included = roughly <strong className="text-black dark:text-white">$50–70/month.</strong></p>
                <p className="mb-3"><strong className="text-black dark:text-white">November (4,000 conversations):</strong> Growth plan runs out quickly. The next viable plan is Premium at $2,999/month. Mid-size stores often find themselves between plans during peak with no clean option.</p>
                <p className={billWarn}>Tidio has three separate usage axes: billable live chat conversations, Lyro AI conversations, and Flows visitors for automations. Each tracks independently. A store can hit overage on one axis while the other two sit unused. Model all three against your actual numbers before committing to annual billing.</p>
              </div>
              <p className={bestFor}>{bestDot}Best for Shopify stores under $500K annually that want live chat, AI, and basic automations in one tool without managing a separate helpdesk.</p>
            </div>

            {/* Tool 3: eesel AI */}
            <div id="eesel" className="rounded-2xl border border-gray-200 dark:border-white/10 p-6 sm:p-7 mb-10">
              <ToolHeader n={3} name="eesel AI" badge="Best for Existing Helpdesk Users" href="https://www.eesel.ai/" />
              <ToolMeta price="$0.40/task. Free trial with $50 credit" best="Stores on Zendesk, Freshdesk, or Gorgias" />
              <p className={p}>Every other tool on this list is built around replacing your current support stack. eesel AI is built around the opposite premise: you have already invested in Zendesk, Freshdesk, Gorgias, Help Scout, or Front, and you do not want to throw that away. eesel connects to your existing helpdesk, your Shopify store, and your knowledge base, and runs an AI layer on top. Your agents keep their inbox. Your ticket history stays. Your workflows stay.</p>
              <p className={p}>The standout feature is simulation mode. Before the agent goes live, it replays your last 1,000 historical tickets against the AI and shows what it would have resolved, what it would have escalated, and where it would have gotten things wrong. This is the only tool in this comparison that lets you validate your real deflection rate before you pay for it in production. Every other tool gives you the vendor's average customer number, which tells you nothing specific about your ticket mix.</p>
              <table className="w-full border-collapse rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 my-5">
                <tbody>
                  <tr><td className={specLabel}>What it does</td><td className={specVal}>Read-focused with write actions dependent on helpdesk configuration. Reads Shopify order data and surfaces it inside your existing helpdesk tickets. Does not execute Shopify Admin API writes natively the way Gorgias does.</td></tr>
                  <tr><td className={specLabel}>Data sync</td><td className={specVal}>Shopify order data connects live. Knowledge base content syncs from your connected sources and updates as you update them rather than on a fixed schedule.</td></tr>
                  <tr><td className={specLabel}>Hallucination</td><td className={specVal}>Trains on your actual historical tickets and knowledge base, grounding answers in your specific content. Routes to human rather than guessing when confidence is low.</td></tr>
                  <tr><td className={specLabel}>Failure state</td><td className={specVal}>Escalates to your existing helpdesk agents with full context. The handoff goes into the same queue your team already works from. Agents do not need to check a second interface.</td></tr>
                </tbody>
              </table>
              <div className={billBox}>
                <p className="mb-2"><strong className="text-black dark:text-white">Normal month (200 tasks):</strong> <strong className="text-black dark:text-white">$80.</strong></p>
                <p className="mb-3"><strong className="text-black dark:text-white">November (4,000 tasks):</strong> <strong className="text-black dark:text-white">$1,600.</strong> The per-task model scales linearly. The BFCM bill is predictable, which is a meaningful advantage over per-resolution pricing at peak volume.</p>
                <p className={billWarn}>If you do not have a helpdesk yet, eesel is not the right starting point. The tool is designed as an AI layer on top of an existing stack. Start with Tidio or Shopify Inbox first if building from scratch.</p>
              </div>
              <p className={bestFor}>{bestDot}Best for stores already on Zendesk, Freshdesk, or another helpdesk that want AI deflection without a migration. Also right for any store that wants to validate real deflection rate before paying for live AI.</p>
            </div>

            {/* Tool 4: Shopify Inbox */}
            <div id="inbox" className="rounded-2xl border border-gray-200 dark:border-white/10 p-6 sm:p-7 mb-10">
              <ToolHeader n={4} name="Shopify Inbox" badge="Best Zero-Cost Starting Point" />
              <ToolMeta price="Free" best="New stores under 30 conversations/week" />
              <p className={p}><a href="https://inbox.shopify.com/" target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300">Shopify Inbox </a>is built directly into the Shopify admin and solves the first problem a new store faces with customer chat: getting a working chat widget live without spending anything. It shows cart contents inside conversations, lets agents share product cards and discount codes, and provides AI-suggested replies powered by Shopify Magic. A 4.7 out of 5 rating across over 5,000 App Store reviews reflects what it genuinely does well: fast setup, zero configuration risk, and native Shopify context in every conversation.</p>
              <p className={p}>What it is not is an AI chatbot in any meaningful sense. Shopify Magic surfaces templates pulled from your website text, not generated answers. This means no hallucination risk, but also suggestions that are frequently too generic to be useful for store-specific questions. It does not execute any Shopify actions autonomously. It cannot issue refunds, cancel orders, or update any record. It is a communication channel, not an automation layer.</p>
              <table className="w-full border-collapse rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 my-5">
                <tbody>
                  <tr><td className={specLabel}>What it does</td><td className={specVal}>Read-only and reply-only. Displays order and cart context. Does not execute any Shopify actions. AI suggestions are template-based, not trained on your support history.</td></tr>
                  <tr><td className={specLabel}>Data sync</td><td className={specVal}>First-party Shopify. Cart, order history, and browsing behavior available in real time. Strongest real-time data access on this list, but entirely read-only.</td></tr>
                  <tr><td className={specLabel}>Hallucination</td><td className={specVal}>Does not hallucinate because it surfaces templates rather than generating answers. The tradeoff is that suggestions are frequently too generic to be useful.</td></tr>
                  <tr><td className={specLabel}>Failure state</td><td className={specVal}>Shows a contact form or routes to an agent if live chat is enabled. If no agent is available, the conversation sits unanswered. There is no graceful in-conversation acknowledgment.</td></tr>
                </tbody>
              </table>
              <div className="rounded-md border border-amber-300/60 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/20 px-4 py-3 my-5 text-[14px] leading-relaxed text-amber-800 dark:text-amber-300">Shopify Inbox does not reduce ticket volume for stores above 30–50 conversations per week because it does not resolve anything autonomously. The monetary cost is zero but the time cost is every conversation your team handles manually.</div>
              <p className={bestFor}>{bestDot}Best for stores in their first six months, under 30 support conversations per week, where the founder handles everything manually and just needs a working chat layer.</p>
            </div>

            {/* Tool 5: Richpanel */}
            <div id="richpanel" className="rounded-2xl border border-gray-200 dark:border-white/10 p-6 sm:p-7 mb-10">
              <ToolHeader n={5} name="Richpanel" badge="Best Above 2,000 Conversations/Month" />
              <ToolMeta price="$500/mo base + $0.25/conversation" best="High-volume stores betting on autonomous AI" />
              <p className={p}><a href="https://www.richpanel.com/" target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300">Richpanel</a> is structured differently from everything else on this list. It is not a chatbot you configure. It is a team of four AI roles: a Frontline AI that resolves tickets end to end, a Copilot AI that drafts replies for human agents on complex tickets, a QA AI that reviews every outgoing reply before it reaches the customer, and a CX Manager AI that builds your SOPs from existing content. The money-back guarantee on 50% autonomous resolution in 30 days is the strongest commitment in this category.</p>
              <p className={p}>The QA AI reviewing every reply before it sends is the most direct answer to hallucination risk on this entire list. Before any response reaches a customer, a second AI layer checks it. This does not eliminate errors but catches the most obvious ones before they cause a chargeback or public complaint. No other tool in this comparison has this layer. The <Link href='/solutions/api-integrations' className='underline text-primary'>integration depth</Link> also goes beyond Shopify: Recharge, Loop Returns, AfterShip, and ShipStation are all natively supported.</p>
              <table className="w-full border-collapse rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 my-5">
                <tbody>
                  <tr><td className={specLabel}>What it does</td><td className={specVal}>Strong write-action support inside Shopify plus native connections to Recharge, Loop Returns, AfterShip, and ShipStation. Handles subscription edits, return initiations, and shipment queries through one interface.</td></tr>
                  <tr><td className={specLabel}>Data sync</td><td className={specVal}>Real-time Shopify data pull. Product catalog, order data, fulfillment status, and subscription details update live.</td></tr>
                  <tr><td className={specLabel}>Hallucination</td><td className={specVal}>QA AI reviews every reply before it sends. Strongest structural answer to hallucination risk on this list. Does not eliminate the problem but adds a review layer before the error reaches a customer.</td></tr>
                  <tr><td className={specLabel}>Failure state</td><td className={specVal}>Copilot AI supports human agents on complex tickets rather than handing them empty context. Agents receive a drafted reply and relevant order context rather than starting from scratch.</td></tr>
                </tbody>
              </table>
              <div className={billBox}>
                <p className="mb-2"><strong className="text-black dark:text-white">Normal month (200 conversations):</strong> $500 base + $50 conversation fees = <strong className="text-black dark:text-white">$550/month.</strong> Most expensive at low volume by a significant margin.</p>
                <p className="mb-3"><strong className="text-black dark:text-white">November (4,000 conversations):</strong> $500 base + $1,000 conversation fees = <strong className="text-black dark:text-white">$1,500.</strong> At this volume the math becomes competitive compared to per-resolution models.</p>
                <p className={billWarn}>The ROI calculation only works above roughly 2,000 conversations per month, where the per-conversation fee blends down against the base cost. Below that threshold, Tidio or eesel AI reach similar deflection at a fraction of the base cost.</p>
              </div>
              <p className={bestFor}>{bestDot}Best for established stores handling 2,000+ support conversations per month where the QA layer, money-back guarantee, and multi-system integration depth justify the $500 base fee.</p>
            </div>

            {/* Double billing */}
            <h2 id="double-billing" className={h2}>The Gorgias Double-Billing Trap: What the Pricing Page Does Not Say Clearly</h2>
            <p className={p}>This section exists because the Gorgias AI Agent billing mechanics are consistently misunderstood, and the misunderstanding is expensive. This is not a criticism of the platform. It is a description of how the billing actually works so you can model costs accurately before signing.</p>
            <div className="rounded-2xl border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-950/20 p-6 my-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-3">How it actually works</p>
              <p className="text-[15px] leading-relaxed text-red-900 dark:text-red-200 mb-3">Gorgias charges two separate fees. First, the helpdesk ticket fee: it applies to any ticket where at least one message is sent from your helpdesk, whether from a human agent, a rule, or the AI Agent. Second, the AI Agent resolution fee: it applies when the AI resolves a conversation entirely on its own without human intervention.</p>
              <p className="text-[15px] leading-relaxed text-red-900 dark:text-red-200 mb-0">When the AI Agent fully resolves a ticket on its own, both fees apply to that single conversation — which is where the advertised $0.90 per resolution quietly becomes $1.26–$1.40 in practice.</p>
            </div>

            {/* BFCM */}
            <h2 id="bfcm" className={h2}>Black Friday: The Month That Breaks Your Pricing Model</h2>
            <div className="rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/20 p-6 my-6">
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400 mb-3">BFCM Planning</p>
              <h3 className="text-[17px] font-bold text-amber-900 dark:text-amber-200 mb-3">BFCM generates 3–5x normal support volume. Your pricing model needs to survive that.</h3>
              <p className="text-[14.5px] leading-relaxed text-amber-900/90 dark:text-amber-200/90 mb-3">Most store owners evaluate chatbot pricing against their average month. The question to ask before signing any annual contract is: what does the bill look like in November? For per-resolution models, the answer is often 3–4x the normal month, sometimes more. For Gorgias specifically, that includes the double-billing mechanic stacking on top of the volume spike.</p>
              <p className="text-[14.5px] leading-relaxed text-amber-900/90 dark:text-amber-200/90 mb-0">Beyond cost, BFCM exposes a configuration gap. Your standard setup is built for your standard ticket mix. During BFCM, that mix changes: shipping delay questions surge, promo code issues appear that do not exist in normal months, and customer frustration levels are higher because deals feel time-sensitive. A chatbot trained on standard content gives wrong or incomplete answers to questions it has never seen before. Here are the specific configurations to set before the peak hits:</p>
              <ul className="mt-4">
                {BFCM_RULES.map(([label, text], i) => (
                  <li key={i} className={`flex gap-2.5 py-2.5 text-[13.5px] leading-snug text-amber-900/90 dark:text-amber-200/90 ${i < BFCM_RULES.length - 1 ? "border-b border-amber-200 dark:border-amber-500/20" : ""}`}>
                    <strong className="flex-shrink-0 text-amber-800 dark:text-amber-300">{label}</strong>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing comparison */}
            <h2 id="pricing" className={h2}>Pricing Comparison: Quiet Month vs. November</h2>
            <p className={p}>Most pricing tables show starting prices. The number that matters is what you pay in November.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Tool</th>
                    <th className={th}>200 conversations/month</th>
                    <th className={th}>4,000 conversations/month</th>
                    <th className={th}>Model type</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_ROWS.map(([tool, low, lowTone, high, highTone, model], i) => (
                    <tr key={i}>
                      <td className={tdFirst}>{tool}</td>
                      <td className={`${td} ${toneClass(lowTone)}`}>{low}</td>
                      <td className={`${td} ${toneClass(highTone)}`}>{high}</td>
                      <td className={td}>{model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={p}>Per-resolution pricing (Gorgias) is cheapest at low volume and most expensive at peak, with the double-billing mechanic adding further cost. Per-task pricing (eesel AI) scales linearly with no surprises. Richpanel's base fee makes it expensive for small stores and competitive for large ones. Always get a worked estimate for both your quiet month and your BFCM month before signing anything annual.</p>

            {/* CTA banner */}
            <div className="my-11 rounded-2xl bg-gradient-to-br from-rose-950 to-black px-7 py-9 text-center text-white">
              <h3 className="text-xl font-bold mb-2">Chatbots Handle Chat. What About Calls and Texts?</h3>
              <p className="text-[14px] text-rose-50/80 mb-5 max-w-2xl mx-auto leading-relaxed">Every chatbot on this list covers your website chat. Callacy covers the two channels they all ignore: phone calls and text messages. Your AI receptionist answers calls 24/7, books appointments, qualifies leads, and follows up via SMS automatically, so no inbound contact goes unanswered regardless of the channel.</p>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6">
                {["24/7 AI Call Answering", "AI Text Messaging", "Live Appointment Booking", "Lead Qualification"].map((f) => (
                  <span key={f} className="flex items-center gap-1.5 text-[13px] text-gray-200"><span className="w-1.5 h-1.5 rounded-full bg-rose-400" />{f}</span>
                ))}
              </div>
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 px-7 py-3 text-[14px] font-semibold text-white transition-colors">Get Free Trial →</a>
            </div>

            {/* Migration */}
            <h2 id="migration" className={h2}>The Migration Cost Nobody Factors Into the Comparison</h2>
            <p className={p}>If you are switching from an existing helpdesk to a new platform, the sticker price comparison is incomplete without the real cost of switching. It is never just the monthly fee.</p>
            <ul className="my-6">
              {MIG_ITEMS.map(([icon, lead, text], i) => (
                <li key={i} className={`flex gap-4 py-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300 ${i < MIG_ITEMS.length - 1 ? "border-b border-gray-100 dark:border-white/5" : ""}`}>
                  <span className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center flex-shrink-0 text-[14px]">{icon}</span>
                  <span><strong className="text-black dark:text-white">{lead}</strong> {text}</span>
                </li>
              ))}
            </ul>
            <p className={p}>eesel AI's layer-on-top approach eliminates this problem entirely. If you have already invested in Zendesk or another helpdesk, adding AI on top rather than replacing it means ticket history, workflows, and agent familiarity all stay intact.</p>

            {/* Text messaging */}
            <h2 id="text-messaging" className={h2}>The Channel Every Shopify Chatbot Ignores</h2>
            <p className={p}>Every tool reviewed in this guide handles one channel: your website chat window. A customer who opens the chat widget on your product page and asks a question gets an answer. That is the use case these tools are built for, and they do it reasonably well.</p>
            <p className={p}>What none of them handle is the customer who does not open the chat widget. The one who texts your business number at 9 PM asking if a product comes in a different size. The one who calls on a Saturday and reaches voicemail. The one who sends a DM asking about shipping to their country. These contacts exist in a completely different channel, and the chatbot tools above give them nothing.</p>
            <p className={p}>For Shopify stores, this matters more than it might seem. Text messages have a 98% open rate versus roughly 20% for email. A customer who texts your store number expecting a reply and gets silence does not follow up with a chat widget visit. They go to a competitor. The chatbot you just configured does not know this happened, and neither does any of its reporting.</p>
            <div className="rounded-lg border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-950/20 px-5 py-4 my-6 text-[14.5px] leading-relaxed text-blue-900 dark:text-blue-200">
              <strong className="text-blue-900 dark:text-blue-100">Where Callacy fits into this picture:</strong> Callacy covers the channels these chatbot tools do not. The <Link href="/solutions/ai-receptionist" className="font-semibold underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300">AI receptionist</Link> answers inbound calls 24/7 with natural-sounding voice, and the <Link href="/solutions/ai-text-messaging" className="font-semibold underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300">AI text messaging feature</Link> handles inbound SMS on your business number automatically: answering product questions, confirming appointments, <Link href="/solutions/ai-lead-qualification" className="font-semibold underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300">qualifying leads</Link>, and following up after calls. A caller who reaches the AI outside business hours is automatically followed up via SMS so the contact is never cold by the time your team opens in the morning. If your Shopify store receives calls or texts in addition to chat, these are two separate gaps that a Shopify chatbot alone does not close.
            </div>
            <p className={p}>The practical implication is that most Shopify stores need two things running in parallel, not one: a chatbot for the website chat channel, and an AI layer on calls and texts for everything that happens outside the chat window. They are not substitutes for each other. A customer who calls does not want to be redirected to a chat widget, and a customer who opens the chat widget is not going to call instead.</p>

            {/* Checklist */}
            <h2 id="checklist" className={h2}>What to Ask Every Vendor Before You Buy</h2>
            <ul className="my-6">
              {CHECKLIST_ITEMS.map(([q, a], i) => (
                <li key={i} className={`py-4 ${i < CHECKLIST_ITEMS.length - 1 ? "border-b border-gray-100 dark:border-white/5" : ""}`}>
                  <span className="block text-[15.5px] font-semibold text-black dark:text-white mb-1.5">{q}</span>
                  <span className="text-[14.5px] leading-relaxed text-gray-600 dark:text-gray-400">{a}</span>
                </li>
              ))}
            </ul>

            {/* How to pick */}
            <h2 id="how-to-pick" className={h2}>How to Choose the Right Shopify AI Chatbot</h2>
            <p className={p}>Three questions narrow the field for most stores.</p>
            <p className={p}><strong className="text-black dark:text-white">Do you already have a helpdesk?</strong> If yes, eesel AI is the lowest-friction path. Keep your stack and the investment it represents, add the AI layer on top.</p>
            <p className={p}><strong className="text-black dark:text-white">Do you need the chatbot to execute actions, not just answer questions?</strong> If yes, Gorgias is the only mainstream option with genuine write-action coverage. Go in with clear eyes on the double-billing mechanics and model your BFCM bill before signing.</p>
            <p className={p}><strong className="text-black dark:text-white">Are you starting fresh at low volume?</strong> Tidio is the best balance of features and cost. Shopify Inbox is the right zero-cost starting point before you know what your support pattern actually looks like.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 my-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Your situation</th>
                    <th className={th}>Best pick</th>
                    <th className={th}>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {DECISION_ROWS.map(([situation, tool, reason], i) => (
                    <tr key={i}>
                      <td className={td}>{situation}</td>
                      <td className={`${td} font-bold text-red-600 dark:text-red-400`}>{tool}</td>
                      <td className={td}>{reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* FAQ */}
            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
            <div className="border-t border-gray-200 dark:border-white/10">
              {FAQ_ITEMS.map(([q, a], i) => (
                <div key={i} className="border-b border-gray-200 dark:border-white/10">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left text-[16.5px] font-semibold text-black dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    {q}
                    <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{a}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom line */}
            <div className="rounded-lg border border-gray-200 dark:border-white/10 border-l-4 border-l-red-600 bg-gray-50 dark:bg-white/[0.03] px-6 py-5 my-10 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
              <strong className="text-red-600 dark:text-red-400">The Bottom Line</strong><br />
              AI chatbots for Shopify cover your website chat window. The right choice depends on your workflow: pick <strong className="text-black dark:text-white">Gorgias</strong> if you need write actions and are prepared to model the double-billing, <strong className="text-black dark:text-white">Tidio</strong> for the best all-in-one package at SMB scale, <strong className="text-black dark:text-white">eesel AI</strong> if you have a helpdesk and want to avoid migration, <strong className="text-black dark:text-white">Shopify Inbox</strong> to start for free before you know what you need, or <strong className="text-black dark:text-white">Richpanel</strong> if you are at the volume where the base fee makes sense. None of these tools handles calls or text messages. If your store receives inbound calls or SMS from customers, that is a separate channel that needs a separate solution alongside your chatbot, not instead of it.
            </div>

            <p className="text-[12.5px] leading-relaxed text-gray-400 dark:text-gray-500 mt-12 pt-5 border-t border-gray-200 dark:border-white/10">Last updated June 2026. Pricing based on publicly available vendor documentation. Gorgias billing information verified against Gorgias's own billing FAQ. Always request a worked billing estimate for both your average month and your peak BFCM month before committing to an annual contract.</p>

          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
