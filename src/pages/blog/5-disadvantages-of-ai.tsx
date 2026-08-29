import { useState, useEffect, useRef } from "react";
import { ChevronDown, AlertTriangle } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "why-serious", label: "Why They Matter" },
  { id: "what-ai-is", label: "What AI Actually Is" },
  { id: "main", label: "The Main Disadvantages" },
  { id: "jobs", label: "Job Displacement" },
  { id: "empathy", label: "No Empathy or Creativity" },
  { id: "privacy", label: "Privacy & Data Risk" },
  { id: "bias", label: "Bias & Unfair Decisions" },
  { id: "wrong", label: "Confident Wrong Answers" },
  { id: "cost", label: "High Cost & Overreliance" },
  { id: "other-risks", label: "Other Risks to Watch" },
  { id: "safest-jobs", label: "Safest Jobs From AI" },
  { id: "responsible", label: "Using AI Responsibly" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "The Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useRef<HTMLOListElement>(null);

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
    <div className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
      <style>{`
        .blog-toc-scroll {
          max-height: 260px;
          overflow-y: auto;
          overscroll-behavior: contain;
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: rgba(169,50,38,0.42) transparent;
          padding-right: 6px;
        }
        .blog-toc-scroll::-webkit-scrollbar { width: 5px; }
        .blog-toc-scroll::-webkit-scrollbar-track { background: transparent; }
        .blog-toc-scroll::-webkit-scrollbar-thumb {
          background: rgba(169,50,38,0.42);
          border-radius: 999px;
        }
      `}</style>
      <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol ref={listRef} className="blog-toc-scroll flex flex-col gap-0.5">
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
      <BlogShare
        url="https://callacy.com/blog/disadvantages-of-ai"
        title="What Are the Disadvantages of AI (Everyone Should Know About)"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "What are the main disadvantages of AI?",
    a: "Job displacement, lack of human empathy and creativity, privacy and data risks, biased decisions, confidently wrong answers, and high cost with overreliance.",
  },
  {
    q: "Is AI more harmful than helpful?",
    a: "Not on its own. AI is a tool, and the outcome depends on how it is built and governed. Used with oversight, it helps far more than it harms.",
  },
  {
    q: "What is the biggest risk of AI for businesses?",
    a: "Acting on AI output without human review. Bias and confident wrong answers cause the most damage when no one checks the important decisions.",
  },
  {
    q: "Which jobs are safest from AI?",
    a: "Healthcare, skilled trades, and creative or strategic roles, because they rely on empathy, physical presence, and human judgment.",
  },
  {
    q: "Can AI replace human creativity?",
    a: "Not really. AI remixes patterns it has seen, but true originality and emotional depth still come from people. It is a strong assistant, not a replacement.",
  },
  {
    q: "How can a business use AI without the downsides?",
    a: "Keep humans involved in important decisions, protect customer data, stay transparent, train staff, and pick vendors with honest practices and a clean human handoff.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[14px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";
const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";
const fixBox = "rounded-lg border-l-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 px-5 py-3 mb-6 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200";

export default function FiveDisadvantagesOfAI() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "What Are the Disadvantages of AI",
    description:
      "The main disadvantages of AI explained simply: job loss, bias, privacy, wrong answers, and cost, plus practical ways to reduce each risk in 2026.",
    canonical: "https://callacy.com/blog/disadvantages-of-ai",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/disadvantages-of-ai"},"name":"What Are the Disadvantages of AI","headline":"What Are the Disadvantages of AI","description":"The main disadvantages of AI explained simply: job loss, bias, privacy, wrong answers, and cost, plus practical ways to reduce each risk in 2026.","image":"https://callacy.com/BlogPictures/disadvantages-of-ai.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.1","reviewCount":"118","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/disadvantages-of-ai.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/disadvantages-of-ai.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        <BlogHero
          category="Risks & Responsible Use"
          categoryIcon={<AlertTriangle className="w-3.5 h-3.5" />}
          title="What Are the Disadvantages of AI (Everyone Should Know About)"
          deck="The main disadvantages of AI explained simply: job loss, bias, privacy, wrong answers, and cost, plus practical ways to reduce each risk in 2026."
          datePublished="2026-05-11"
          image={{
            src: "/BlogPictures/disadvantages-of-ai.webp",
            alt: "The disadvantages of AI",
            title: "What Are the Disadvantages of AI",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              The main disadvantages of AI are job displacement, the lack of real human empathy and creativity, privacy and data security risks, biased or unfair decisions, confident wrong answers, and high cost paired with growing overreliance. None of these mean AI is not worth using — they are the trade-offs you plan around. The people and businesses who get real value from AI are the ones who know these limits going in and keep a human hand on the decisions that actually matter. This guide breaks down each disadvantage in plain language and, more usefully, how to reduce the damage from each one.
            </div>

            {/* Key Takeaways */}
            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>AI's biggest downsides cluster into six areas: jobs, empathy, privacy, bias, wrong answers, and cost.</span></li>
              <li className={li}>{bullet}<span>The real danger is rarely the tool itself. It is using AI without oversight on decisions that affect people.</span></li>
              <li className={li}>{bullet}<span>Bias is silent and scales fast. One flawed model can affect thousands before anyone notices.</span></li>
              <li className={li}>{bullet}<span>AI sounds confident even when it is wrong, which is why a human check matters on anything consequential.</span></li>
              <li className={li}>{bullet}<span>Privacy risk touches everyone, including people who never open an AI tool themselves.</span></li>
              <li className={li}>{bullet}<span>With sensible guardrails, AI's benefits are real. The answer is responsible use, not avoidance.</span></li>
            </ul>

            {/* Why serious */}
            <h2 id="why-serious" className={h2}>Why the Disadvantages of AI Are Worth Taking Seriously</h2>
            <p className={p}>Most people searching for the disadvantages of AI are not anti-technology. They are uneasy, and that unease is reasonable. AI now sits inside hiring decisions, loan approvals, <Link href="/industries/medical-clinic" className={link}>medical</Link> scans, and the <Link href="/solutions/ai-customer-support" className={link}>customer service</Link> line you call when something goes wrong. When a tool reaches that far into daily life, its weak points stop being academic and start affecting real outcomes.</p>
            <p className={p}>Here is the honest framing. AI is genuinely useful and genuinely flawed at the same time. Pretending it has no downsides leads businesses into backlash, fines, and expensive mistakes. Pretending it is all downside leaves you behind. The useful move is to understand the specific risks, then build around them.</p>

            {/* What AI is */}
            <h2 id="what-ai-is" className={h2}>What AI Actually Is, and Why That Creates Limits</h2>
            <p className={p}>Artificial intelligence is software that learns from data, spots patterns, and makes predictions or decisions that used to need a person. The key thing to understand is that AI does not think the way you do. It matches patterns at enormous speed using huge amounts of data.</p>
            <p className={p}>That single fact explains both its power and almost every disadvantage below. A system that predicts the most likely next word or the most statistically similar face has no understanding of truth, fairness, or context. It will repeat the bias in its training data, sound certain when it is wrong, and miss the human nuance a person would catch instantly.</p>

            {/* Main table */}
            <h2 id="main" className={h2}>The Main Disadvantages of AI (and How to Reduce Each One)</h2>
            <p className={p}>Most guides stop at naming the problems. The part that actually helps is what you do about them, so each disadvantage below comes with a practical way to limit it.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Disadvantage</th>
                    <th className={th}>Who feels it most</th>
                    <th className={th}>How to reduce the risk</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Job displacement</td><td className={td}>Repetitive and entry-level roles</td><td className={td}>Reskill toward judgment-heavy work; use AI as a multiplier, not a replacement</td></tr>
                  <tr><td className={tdFirst}>No empathy or real creativity</td><td className={td}>Healthcare, support, creative teams</td><td className={td}>Keep humans on emotional and original work; let AI assist, not lead</td></tr>
                  <tr><td className={tdFirst}>Privacy and data risk</td><td className={td}>Everyone, user or not</td><td className={td}>Collect less data, encrypt it, choose vendors with clear policies</td></tr>
                  <tr><td className={tdFirst}>Bias and unfair decisions</td><td className={td}>Hiring, lending, healthcare, policing</td><td className={td}>Audit models regularly; keep a human approving consequential calls</td></tr>
                  <tr><td className={tdFirst}>Confident wrong answers</td><td className={td}>Anyone trusting AI output blindly</td><td className={td}>Verify important outputs; require the system to flag uncertainty</td></tr>
                  <tr><td className={tdFirst}>High cost and overreliance</td><td className={td}>Small businesses, individuals</td><td className={td}>Scope projects tightly; keep core human skills sharp</td></tr>
                </tbody>
              </table>
            </div>

            {/* 1. Jobs */}
            <h2 id="jobs" className={h2}>Job Displacement and Automation</h2>
            <p className={p}>This is the disadvantage most people think of first. AI is very good at replacing repetitive, predictable tasks, which puts pressure on customer support, data entry, manufacturing lines, and routine retail roles. New jobs do appear, but the transition is neither smooth nor fair, and workers who lose a role often lack an easy path into new ones.</p>
            <div className={fixBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">How to reduce it:</span> Move toward work that rewards human judgment, relationships, and physical presence. For businesses, the smarter play is to use AI to handle the routine workload so your people can focus on higher-value work, rather than cutting headcount and hoping for the best.</div>

            {/* 2. Empathy */}
            <h2 id="empathy" className={h2}>Lack of Human Emotion and Creativity</h2>
            <p className={p}>No matter how advanced it gets, AI does not feel anything. It can recognise the words "I am upset" without understanding what that means, which becomes a real problem in healthcare, grief, mental health, and sensitive support. It also struggles with true originality. It remixes what it has already seen, so AI writing and art often feel generic.</p>
            <div className={fixBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">How to reduce it:</span> Keep humans on anything that needs empathy, taste, or genuine new ideas. Use AI as a fast assistant for drafts and options, then let a person make the call. The best customer-facing setups, like a well-built <Link href="/blog/best-ai-agent-for-customer-service" className={link}>AI agent for customer service</Link>, are designed to hand off to a real person the moment a conversation turns emotional.</div>

            {/* 3. Privacy */}
            <h2 id="privacy" className={h2}>Privacy and Data Security Risks</h2>
            <p className={p}>AI runs on data, and lots of it. That creates a privacy problem, because companies gather large amounts of personal information, often without people fully understanding what is collected or how it is used. Add the risk of breaches and the misuse of data for tracking or manipulation, and this becomes the one disadvantage that affects you even if you never touch an AI tool yourself.</p>
            <div className={fixBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">How to reduce it:</span> Collect the minimum data you actually need, encrypt it in transit and at rest, and pick AI vendors with clear, readable data policies rather than vague ones. If you deploy AI in your own business, decide upfront what you store and for how long.</div>

            {/* 4. Bias */}
            <h2 id="bias" className={h2}>Bias and Inaccurate Decisions</h2>
            <p className={p}>AI is only as fair as the data it learns from. If that data carries historical bias, the model carries it too. This is not theoretical. Hiring tools have been caught downgrading women, facial recognition has misidentified people of colour at far higher rates, and lending models have quietly discriminated against minority applicants. The damage is worse because it happens silently and at scale, affecting many people before anyone spots it.</p>
            <div className={fixBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">How to reduce it:</span> Audit AI systems for biased outcomes on a regular schedule, build with diverse teams, and never let an algorithm make a final call on hiring, credit, healthcare, or anything else that changes a person's life without human review.</div>

            {/* 5. Wrong */}
            <h2 id="wrong" className={h2}>Confident Wrong Answers</h2>
            <p className={p}>This is the disadvantage most listicles skip, and it is one of the most practical. When an AI model does not know something, it does not go quiet. It guesses, and it guesses with total confidence. It will state a policy that does not exist, quote a price that changed last month, or invent a fact that sounds completely plausible. In casual use, this is annoying. In a business workflow, it is an operational failure that erodes trust fast.</p>
            <div className={fixBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">How to reduce it:</span> Treat AI output as a draft, not a verdict, on anything that matters. Verify important answers against a reliable source, and choose or configure systems that escalate to a human when they are unsure, rather than bluffing.</div>

            {/* 6. Cost */}
            <h2 id="cost" className={h2}>High Cost and Overreliance</h2>
            <p className={p}>People assume AI saves money. The reality is more complicated. Building and training large models costs a fortune in compute resources, and even using off-the-shelf tools entails ongoing fees, integration work, and staff training. The bills often arrive later than expected. Alongside the money sits a quieter cost: the more we lean on AI, the more our own skills can fade, from writing to basic problem-solving.</p>
            <div className={fixBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">How to reduce it:</span> Scope AI projects tightly and tie them to a clear outcome rather than adopting AI for its own sake. Keep your team's core skills sharp so a tool outage or a wrong answer does not leave you stuck. Well-chosen, narrow deployments tend to pay off. Broad, vague ones tend to drain budget.</div>

            {/* Other risks */}
            <h2 id="other-risks" className={h2}>Other Risks Worth Keeping on Your Radar</h2>
            <p className={p}>Beyond the six above, three societal risks deserve a mention. AI carries a real environmental cost, since training and running large models consumes significant energy and water. A handful of large tech companies control much of the field, which concentrates power over how the technology develops. And AI-generated deepfakes and misinformation are getting harder to tell from the real thing, with consequences for elections, scams, and personal reputations. These are bigger than any one business, but they are part of the honest picture.</p>

            {/* Safest jobs */}
            <h2 id="safest-jobs" className={h2}>Which Jobs Are Safest From AI?</h2>
            <p className={p}>Some work resists automation because it depends on things AI cannot replicate. <Link href="/industries/medical-clinic" className={link}>Healthcare</Link> roles lean on empathy, touch, and life-or-death judgment. Skilled trades like <Link href="/industries/plumbing" className={link}>plumbing</Link>, <Link href="/industries/electrician" className={link}>electrical</Link>, and <Link href="/industries/hvac" className={link}>HVAC</Link> involve hands-on problem-solving in messy, unpredictable spaces. Creative and strategic roles need taste, vision, and original thinking. The pattern is clear: jobs built on empathy, physical presence, or genuine judgment are the least exposed.</p>

            {/* Inline CTA */}
            <div className="my-8 rounded-xl border border-rose-500/30 bg-rose-50 dark:bg-rose-950/20 px-6 py-5">
              <p className="text-[16px] leading-relaxed text-gray-800 dark:text-gray-200">
                Worried about AI's risks?{" "}
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className={link}>Try Callacy free →</a>{" "}
                AI that answers your calls 24/7 and hands off to a human the moment it matters, no guesswork required.
              </p>
            </div>

            {/* Responsible */}
            <h2 id="responsible" className={h2}>How to Use AI Responsibly</h2>
            <p className={p}>The businesses that win with AI are not the ones that avoid it or rush in blindly. They are the ones that put guardrails in place first:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Keep humans in the loop</strong> on every consequential decision. AI suggests, a person decides.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Protect data</strong> with encryption, access controls, minimal collection, and clear retention limits.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Be transparent</strong> so people know when they are dealing with AI and how their data is used.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Train your team</strong> to understand both what AI can do and where it fails, so they catch mistakes early.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Choose responsible vendors.</strong> Favour tools with clean handoff to humans and honest data practices. If you are weighing options, our guides on the <Link href="/blog/what-are-the-best-ai-voice-agents" className={link}>best AI voice agents</Link> and the <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>best AI receptionist for small business</Link> walk through what good, accountable AI deployment actually looks like.</span></li>
            </ul>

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
            <h2 id="bottom-line" className={h2}>The Bottom Line</h2>
            <p className={p}>The disadvantages of AI are real and worth taking seriously. Job loss, lack of empathy, privacy risks, bias, confidence errors, and cost are not distant worries. They affect real people and real businesses right now.</p>
            <p className={p}>That is not a reason to reject AI. It is a reason to use it with your eyes open. Keep humans in the loop on the decisions that matter, protect your data, verify what AI tells you, and choose tools built to be accountable. Handled that way, AI becomes a genuine advantage instead of a liability waiting to surface.</p>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">AI with a human safety net, on every call.</h3>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Try Callacy free →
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
