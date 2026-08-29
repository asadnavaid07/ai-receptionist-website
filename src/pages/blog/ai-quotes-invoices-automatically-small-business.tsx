import { useState, useEffect } from "react";
import { ChevronDown, Phone, Check } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "key-takeaways", label: "Key Takeaways" },
  { id: "what-it-means", label: "What AI Billing Automation Means" },
  { id: "hidden-cost", label: "The Hidden Cost of Manual Billing" },
  { id: "where-ai-handles", label: "Where AI Handles the Work" },
  { id: "workflow", label: "The Quote-to-Cash Workflow" },
  { id: "clean-data", label: "Why Clean Lead Data Matters" },
  { id: "tools", label: "Tools Businesses Are Using" },
  { id: "setup-first", label: "What to Set Up First" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "The Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);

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

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <nav className="hidden lg:block w-56 flex-shrink-0 sticky top-24 self-start rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol className="flex flex-col gap-0.5">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id}>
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
  );
}

const FAQ_ITEMS = [
  {
    q: "Can AI really send quotes automatically without human input?",
    a: "For standard jobs with defined pricing, yes. AI pulls job details from your CRM or call intake, applies your rate card, generates a line-item quote, and sends it to the client — without manual involvement. For custom or complex-scope work, human review before sending is still the right approach.",
  },
  {
    q: "What happens if a client doesn't approve the quote?",
    a: "Most AI billing tools include automated follow-up sequences for unapproved quotes — a reminder at 48 hours, another at 5 days, and a final notice before the quote expires. You configure the timing and messaging; the system executes without manual chasing.",
  },
  {
    q: "Does AI invoicing work with accounting software like QuickBooks or Xero?",
    a: "Yes. Most AI invoice platforms integrate natively with QuickBooks, Xero, and FreshBooks. When a payment is received, the system marks the invoice as paid and automatically syncs the transaction to your accounting software.",
  },
  {
    q: "How does AI know what to put in the quote?",
    a: "AI quote tools pull from structured data: your rate card, the job details captured in your CRM, the client's previous order history, and any pricing rules you've configured. The more complete your CRM data, the more accurate the automated quote. This is why accurate call intake through an AI receptionist that captures job details in real time is the foundation of reliable billing automation.",
  },
  {
    q: "Is AI billing automation secure for client financial data?",
    a: "Reputable AI billing platforms use encryption, secure payment processing through partners like Stripe, and access controls that meet standard financial data requirements. As with any financial tool, review the platform's data handling policy before connecting sensitive client information.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";
const lead = "font-semibold text-black dark:text-white";

export default function AIQuotesInvoicesAutomaticallySmallBusiness() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Sends Quotes and Invoices Automatically for Small Businesses",
    description:
      "Yes, AI can generate, send, and follow up on quotes and invoices automatically. Here's exactly how small businesses are using it to save hours and get paid faster in 2026.",
    canonical: "https://callacy.com/blog/ai-quotes-invoices-automatically-small-business",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/ai-quotes-invoices-automatically-small-business"},"name":"AI Sends Quotes and Invoices Automatically for Small Businesses","headline":"AI Sends Quotes and Invoices Automatically for Small Businesses","description":"Yes, AI can generate, send, and follow up on quotes and invoices automatically. Here's exactly how small businesses are using it to save hours and get paid faster in 2026.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.2","reviewCount":"242","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><Link href="/" className="hover:text-red-600 transition-colors">Home</Link></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><Link href="/blog" className="hover:text-red-600 transition-colors">Blog</Link></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">AI Quotes &amp; Invoices Automation</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <a href={window.location.pathname.startsWith("/au") ? "/au/blog" : "/blog"} className="not-prose inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">← Back to Blog</a>

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
              <Phone className="w-3.5 h-3.5" />
              AI Billing Automation
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 text-black dark:text-white">
              Can AI Send Quotes and Invoices Automatically for Small Businesses in 2026?
            </h1>

            <img
              src="/BlogPictures/ai-quotes-invoices-automatically-small-business.webp"
              alt="Can AI Send Quotes and Invoices Automatically for Small Businesses in 2026?"
              className="rounded-md w-full my-4"
            />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-500 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>•</span>
              <span>Published on June 25, 2026</span>
              <span>•</span>
              <span>10 min read</span>
              <span>•</span>
              <span>United States</span>
            </div>

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Yes. AI can generate quotes, send invoices, follow up on unpaid bills, and automatically sync everything to your accounting software, without a human touching any step. For small businesses spending 3 to 5 hours a month on manual invoicing, that time adds up to real money. This guide covers exactly what AI billing automation does, which parts of the quote-to-cash process it handles reliably, where human review still matters, and how small businesses are building end-to-end workflows that run without daily intervention.
            </div>

            {/* Key takeaways */}
            <h2 id="key-takeaways" className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>AI can generate quotes from call notes or <Link href="/solution/customer-crm" className="text-primary hover:underline">CRM data</Link>, send them to clients, convert approvals into invoices, and automatically follow up on unpaid balances.</span></li>
              <li className={li}>{bullet}<span>Small businesses that spend 3 to 5 hours per month on manual invoicing are losing $18,000 to $24,000 per year in billable time across their full client rosters.</span></li>
              <li className={li}>{bullet}<span>The quote-to-cash process from initial inquiry to payment received can be largely automated with the right combination of tools.</span></li>
              <li className={li}>{bullet}<span>AI works best when the lead information is captured accurately at the start. A missed detail in the first call creates errors that cascade through the entire billing workflow.</span></li>
              <li className={li}>{bullet}<span>Callacy captures complete caller and job information during the call and syncs it directly to your CRM, so your billing automation starts with clean, accurate data.</span></li>
              <li className={li}>{bullet}<span>Human review still matters for complex, high-value, or custom-scope quotes. AI handles volume; humans handle nuance.</span></li>
            </ul>

            {/* What it means */}
            <h2 id="what-it-means" className={h2}>What AI Billing Automation Actually Means for Small Businesses</h2>
            <p className={p}>The phrase covers several distinct capabilities that work together across the billing lifecycle. Understanding what each part does and doesn't do prevents the common mistake of automating the wrong step and still doing most of the work manually.</p>
            <p className={p}><span className={lead}>Quote generation.</span> AI pulls job details from your CRM or call notes, applies your pricing rules, and drafts a quote in seconds. Tools like ServiceM8, Endeavor AI, and Invoicer.ai generate line-item quotes from natural language input. You describe the job, and the AI formats and prices it based on your rate card.</p>
            <p className={p}><span className={lead}>Quote delivery and approval.</span> The system sends the quote to the client by email or SMS, with a client portal link for electronic approval or e-signature. When the client approves, the system logs the approval and automatically triggers the next step.</p>
            <p className={p}><span className={lead}>Invoice conversion.</span> Once a quote is approved, AI converts it to an invoice in one action, no re-entering data, no reformatting. The invoice goes out immediately or on a schedule you set.</p>
            <p className={p}><span className={lead}>Payment tracking and reminders.</span> The system monitors payment status and sends automated reminders at intervals you define: a gentle reminder two days before the due date, a follow-up on the day, and escalating notices for overdue balances. No manual chasing required.</p>
            <p className={p}><span className={lead}>Reconciliation and CRM sync.</span> When payment arrives, the system marks the invoice paid, updates your CRM, and syncs to your accounting software. The entire transaction is logged without manual data entry.</p>

            {/* Hidden cost */}
            <h2 id="hidden-cost" className={h2}>The Hidden Cost of Manual Quoting and Invoicing</h2>
            <p className={p}>Most small business owners underestimate what manual billing actually costs them because the time doesn't show up as a line item.</p>
            <p className={p}>Here's what the manual process looks like in practice: a client calls, you take notes, finish the job or consultation, open a template, copy the client's details from a spreadsheet, calculate the quote, attach a discount you promised, save as PDF, email it, wait three days, chase for a response, convert to invoice manually, send again, monitor payment, send a reminder, follow up again.</p>
            <p className={p}>For 20 clients per month, that cycle runs 3 to 5 hours. For 40 clients, it doubles. Over the course of a full year, the administrative overhead of manual quoting and invoicing consumes time that should be devoted to billable work or left unworked.</p>
            <p className={p}><Link href="/solutions/ai-workflow-automation" className="text-primary hover:underline">AI automation</Link> compresses that entire cycle. Quote generation takes seconds. Delivery and follow-up happen without intervention. Payment tracking runs in the background. The business owner reviews and approves; the system executes.</p>

            {/* Where AI handles */}
            <h2 id="where-ai-handles" className={h2}>Where AI Handles the Work and Where It Doesn't</h2>
            <h3 className={h3}>AI handles reliably:</h3>
            <ul className={ul}>
              {[
                "Generating quotes from structured job data or CRM fields",
                "Sending quotes and invoices on schedule",
                "Following up on unpaid invoices automatically",
                "Converting approved quotes to invoices in one step",
                "Syncing payment status to accounting software",
                "Sending payment confirmations to clients",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Human review still matters for:</h3>
            <ul className={ul}>
              {[
                "Custom-scope projects where pricing requires judgment",
                "High-value quotes where a personal touch improves conversion",
                "Disputes or unusual payment situations",
                "First-time clients where relationship context matters",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>The practical split for most small businesses: AI handles 80-90% of routine quote and invoice volume. Humans review the complex or high-stakes 10-20%.</p>

            {/* Workflow */}
            <h2 id="workflow" className={h2}>The Quote-to-Cash Workflow Most Small Businesses Should Be Running</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Stage</th>
                    <th className={th}>What Happens</th>
                    <th className={th}>AI or Human</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Lead call received</td><td className={td}>Caller details and job scope captured</td><td className={td}>AI receptionist</td></tr>
                  <tr><td className={tdFirst}>CRM entry</td><td className={td}>Contact, job type, urgency logged automatically</td><td className={td}>AI — automatic sync</td></tr>
                  <tr><td className={tdFirst}>Quote generated</td><td className={td}>Line items pulled from rate card, quote drafted</td><td className={td}>AI</td></tr>
                  <tr><td className={tdFirst}>Quote sent</td><td className={td}>Delivered by email or SMS with approval link</td><td className={td}>AI</td></tr>
                  <tr><td className={tdFirst}>Client approves</td><td className={td}>E-signature or portal confirmation logged</td><td className={td}>Client action</td></tr>
                  <tr><td className={tdFirst}>Invoice created</td><td className={td}>Quote converted to invoice automatically</td><td className={td}>AI</td></tr>
                  <tr><td className={tdFirst}>Invoice sent</td><td className={td}>Delivered immediately or on the scheduled date</td><td className={td}>AI</td></tr>
                  <tr><td className={tdFirst}>Payment reminder</td><td className={td}>Automated at 2 days before, on the day, and overdue</td><td className={td}>AI</td></tr>
                  <tr><td className={tdFirst}>Payment received</td><td className={td}>Invoice marked paid, CRM updated, accounting synced</td><td className={td}>AI</td></tr>
                  <tr><td className={tdFirst}>Complex quote</td><td className={td}>Reviewed and adjusted before sending</td><td className={td}>Human</td></tr>
                </tbody>
              </table>
            </div>

            {/* Clean data */}
            <h2 id="clean-data" className={h2}>Why Clean Lead Data Is the Foundation of Billing Automation</h2>
            <p className={p}>Billing automation only works as well as the data it starts with. If a client's name is wrong, the job scope is incomplete, or the address is missing from the initial capture, those errors carry through every downstream step — the quote, the invoice, the payment reminder, and the CRM record.</p>
            <p className={p}>This is where the front of the funnel matters more than most small businesses realize. The first call is when job details are established. If that call goes to voicemail, gets taken on paper, or isn't captured in your CRM, the billing automation has nothing clean to work with.</p>
            <p className={p}><Link href="/" className="text-primary hover:underline">Callacy</Link> solves this at the source. When a caller enquires about a job, the <Link href="/solutions/ai-receptionist" className="text-primary hover:underline">AI receptionist</Link> captures their name, contact number, address, job type, urgency, and any other details you configure during the call, in real time, and syncs everything directly to your CRM. By the time the call ends, the data your billing workflow needs is already in the system, ready to trigger quote generation.</p>
            <p className={p}>That connection from the first call to the automated quote is what makes end-to-end billing automation actually work for small businesses. Without accurate intake, you're automating over bad data.</p>

            {/* Inline CTA */}
            <div className="my-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-9 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Stop Losing Leads Before the Quote Even Gets Sent</h3>
              <p className="text-[15px] leading-relaxed text-rose-50 max-w-2xl mx-auto mb-5">
                Callacy captures complete job and contact details on every inbound call — 24/7 — and syncs directly to your CRM, so your billing automation starts with clean data.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-rose-50 mb-6">
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> <Link href="/blog/best-ai-phone-answering-service" className="underline">24/7 AI Call Answering</Link></span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> Automatic CRM Sync</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4" /> <Link href="/solutions/ai-lead-qualification" className="underline">Lead Qualification on Every Call</Link></span>
              </div>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Try Callacy Free →
              </a>
            </div>

            {/* Tools */}
            <h2 id="tools" className={h2}>Tools Small Businesses Are Using for AI Quote and Invoice Automation</h2>
            <h3 className={h3}>For quote and invoice generation:</h3>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={lead}>Invoicer.ai</span> — Generates quotes and invoices from natural language input, converts approvals to invoices in one click, supports 135+ payment currencies.</span></li>
              <li className={li}>{bullet}<span><span className={lead}>ServiceM8</span> — Built for trade contractors. AI drafts quote and invoice descriptions from job notes, saving significant writing time per week.</span></li>
              <li className={li}>{bullet}<span><span className={lead}>KipBill</span> — Voice-to-invoice capability. Speak the job details, the AI formats and sends the invoice.</span></li>
            </ul>
            <h3 className={h3}>For payment automation and reconciliation:</h3>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={lead}>QuickBooks and Xero</span> — Both offer automated payment reminders, overdue tracking, and accounting sync.</span></li>
              <li className={li}>{bullet}<span><span className={lead}>FreshBooks</span> — Recurring invoice automation and late payment fee rules.</span></li>
              <li className={li}>{bullet}<span><span className={lead}>Stripe</span> — Payment processing with automated receipt delivery and CRM sync via Zapier or native integrations.</span></li>
            </ul>
            <h3 className={h3}>For connecting the stack:</h3>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={lead}>Zapier</span> — Connects your AI receptionist, CRM, invoice tool, and accounting software when native integrations aren't available.</span></li>
              <li className={li}>{bullet}<span><span className={lead}>HubSpot CRM</span> — Native integration with most invoice tools. Quote generation directly from deal records.</span></li>
            </ul>

            {/* Setup first */}
            <h2 id="setup-first" className={h2}>What to Set Up First</h2>
            <p className={p}><Link href="/blog/best-ai-receptionist-small-business-in-2026" className="text-primary hover:underline">Small businesses</Link> attempting to automate quoting and invoicing in one go typically stall. The practical approach is to automate one stage at a time, confirm it works, then extend.</p>
            <ol className="mb-6 space-y-3 list-decimal pl-5 marker:font-bold marker:text-red-600">
              <li className="pl-2 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">Automate invoice delivery and payment reminders for existing clients. This alone recovers hours of manual follow-up with zero disruption to your current workflow.</li>
              <li className="pl-2 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">Connect your CRM to your invoice tool. Test quote generation from existing contact records.</li>
              <li className="pl-2 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">Configure your <Link href="/solutions/ai-receptionist" className="text-primary hover:underline">AI receptionist</Link> to capture job details during inbound calls and automatically sync them to the CRM. This closes the gap between the first call and the quote.</li>
              <li className="pl-2 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">Review the end-to-end flow, from call to quote to invoice to payment, and identify which steps still require manual intervention.</li>
            </ol>
            <p className={p}>Most small businesses find that 80% of their billing volume runs automatically within a month of this setup.</p>

            {/* FAQ */}
            <h2 id="faq" className={h2}>FAQs</h2>
            <div className="border-t border-gray-200 dark:border-white/10">
              {FAQ_ITEMS.map((item, i) => (
                <div key={i} className="border-b border-gray-200 dark:border-white/10">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left text-[16.5px] font-semibold text-black dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    {item.q}
                    <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{item.a}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom line */}
            <div id="bottom-line" className="mt-12 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border-l-4 border-red-600 px-7 py-7">
              <h2 className="text-2xl font-bold mb-4 text-black dark:text-white">The Bottom Line</h2>
              <p className={p}>AI can automatically send quotes and invoices for small businesses, and in 2026, the tools to do so are accessible, affordable, and reliable for standard billing workflows. The businesses getting the most out of billing automation aren't necessarily the ones with the most sophisticated tools. They're the ones that capture clean data at the first point of <Link href="/contact-us" className="text-primary hover:underline">contact</Link>, build a connected workflow from call to payment, and let AI handle the volume while humans focus on the work that actually requires judgment.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">For small businesses still chasing invoices manually and copying client details from spreadsheets into quote templates, the time cost is real, and the fix is straightforward. Start with payment reminders. Connect your CRM. Capture better data on the first call. The rest of the automation follows naturally from there.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Start every quote with clean, accurate call data</h3>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Try Callacy Free →
              </a>
            </div>

          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
