import { useEffect, useRef, useState } from "react";
import { ChevronDown, Wrench } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "takeaways", label: "Key Takeaways" },
  { id: "comparison", label: "Call Handling Options" },
  { id: "asking-for", label: "What Owners Actually Ask For" },
  { id: "three-tools", label: "Three Tools, Not One" },
  { id: "what-it-does", label: "What It Actually Does" },
  { id: "skeptics", label: "Why Some Owners Say No" },
  { id: "pricing", label: "What Shops Are Paying" },
  { id: "configuration", label: "Setup Matters Most" },
  { id: "checklist", label: "What to Look For" },
  { id: "objections", label: "Common Objections" },
  { id: "faq", label: "Frequently Asked Questions" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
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
        Table of Contents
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
        url="https://callacy.com/blog/ai-auto-shop-receptionist"
        title="What the Heck Is an AI Auto Shop Receptionist?"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Can an AI auto shop receptionist tell a customer what's wrong with their car?",
    a: "No, and it should not try to. It captures the customer's description of the issue for the service writer to review, rather than attempting a diagnosis based on limited phone information.",
  },
  {
    q: "Is this the same as AI estimating software used in body shops?",
    a: "No. AI estimating tools help generate or check repair estimates once a vehicle is already being assessed. An AI receptionist handles the phone call and scheduling that happens before that, a completely separate part of the workflow.",
  },
  {
    q: "Will customers know they're talking to an AI?",
    a: "Often, yes, especially in a longer conversation. Most customers care more about getting an immediate answer and a booked appointment than about who or what answered the call.",
  },
  {
    q: "Does it replace the need for a service writer or front-desk staff?",
    a: "No. It is best used to absorb call volume during the busiest hours, not to eliminate the role entirely. Complex, sensitive, or judgment-heavy calls should still route to a person.",
  },
];

const TAKEAWAYS = [
  "Shop owners usually ask for three things at once: help answering calls, help scheduling, and help diagnosing vehicle issues. Only the first two are what an AI receptionist actually does.",
  "AI estimating tools already exist and are used in body shops today, but they are a completely different product category from that of an AI receptionist.",
  "Plenty of shop owners are genuinely skeptical of automated phone systems, usually because of bad experiences with old-style phone trees, not because the newer AI tools do the same thing.",
  "Real shops using AI voice tools report costs as low as $0.18 per minute, far below the cost of a call center or an extra front-desk hire.",
  "The tool matters less than the setup. Two shops running the identical AI receptionist can get very different results depending on how the call flow, escalation rules, and follow-ups are configured.",
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const link = "text-primary hover:underline font-medium";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function AIAutoShopReceptionist() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "What Is an AI Auto Shop Receptionist? (2026 Explained)",
    description:
      "A clear breakdown of what an AI auto shop receptionist actually does, how it differs from AI estimating tools, real costs, and honest answers to common objections.",
    canonical: "https://callacy.com/blog/ai-auto-shop-receptionist",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/ai-auto-shop-receptionist" },
            name: "What the Heck Is an AI Auto Shop Receptionist?",
            headline: "What the Heck Is an AI Auto Shop Receptionist?",
            description:
              "A clear breakdown of what an AI auto shop receptionist actually does, how it differs from AI estimating tools, real costs, and honest answers to common objections.",
            image: "https://callacy.com/BlogPictures/ai-auto-shop-receptionist.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-07-05",
            dateModified: "2026-07-05",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "99",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/ai-auto-shop-receptionist.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/ai-auto-shop-receptionist.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Automotive"
          categoryIcon={<Wrench className="w-3.5 h-3.5" />}
          title="What the Heck Is an AI Auto Shop Receptionist?"
          deck="A clear breakdown of what an AI auto shop receptionist actually does, how it differs from AI estimating tools, real costs, and honest answers to common objections."
          datePublished="2026-07-05"
          image={{
            src: "/BlogPictures/ai-auto-shop-receptionist.webp",
            alt: "AI receptionist answering a phone call for a busy auto repair shop",
            title: "What Is an AI Auto Shop Receptionist",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              An <Link href="/industries/automotive" className={link}>AI auto shop receptionist</Link> is a phone system that answers incoming calls for a repair shop the moment they come in, gathers the customer's vehicle and service information, checks scheduling availability, and books the appointment, without a service writer having to stop working on a car to grab the phone. It is not the same thing as an AI that writes repair estimates or diagnoses a vehicle issue. Those are separate tools solving separate problems, and confusing the three is where many shop owners get lost before they even start evaluating options.
            </div>

            <h2 id="takeaways" className={h2}>Key Takeaways</h2>
            <ul className="mb-6 grid gap-3">
              {TAKEAWAYS.map((item) => (
                <li key={item} className="flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison: Handling Calls at an Auto Shop</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Option</th>
                    <th className={th}>Answers instantly</th>
                    <th className={th}>Books appointments</th>
                    <th className={th}>Cost range</th>
                    <th className={th}>Coverage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Service writer answers personally</td><td className={td}>When available</td><td className={td}>Yes</td><td className={td}>Existing salary</td><td className={td}>Business hours only</td></tr>
                  <tr><td className={tdFirst}>Voicemail</td><td className={td}>No</td><td className={td}>No</td><td className={td}>Free</td><td className={td}>24/7, but unattended</td></tr>
                  <tr><td className={tdFirst}>Traditional call center</td><td className={td}>Mostly</td><td className={td}>Sometimes</td><td className={td}>$1,500â€“$4,000+/mo</td><td className={td}>Depends on plan</td></tr>
                  <tr><td className={tdFirst}>AI auto shop receptionist (like Callacy)</td><td className={td}>Yes</td><td className={td}>Yes</td><td className={td}>Flat rate, from $89/mo</td><td className={td}>24/7</td></tr>
                  <tr><td className={tdFirst}>AI estimating tool</td><td className={td}>Not applicable</td><td className={td}>Not applicable</td><td className={td}>Varies</td><td className={td}>Not phone-related</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="asking-for" className={h2}>What Shop Owners Are Actually Asking For</h2>
            <p className={p}>Shop owners bring up the same cluster of problems together, and it is worth separating them before going any further. The first is <Link href="/solutions/ai-phone-answering" className={link}>answering calls</Link>, since a service writer mid-inspection cannot also be picking up the phone. The second is <Link href="/solutions/smart-scheduling" className={link}>scheduling</Link>, since even when the phone is answered, checking the bay schedule and booking a slot take time away from the car in front of them. The third is diagnosis, since customers often describe a symptom over the phone and want some sense of what is wrong before they even bring the car in.</p>
            <p className={p}>These are three genuinely different problems, and no single tool solves all three today. An <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> solves the first two well. Diagnosis over the phone, based on a customer's description of a noise or a warning light, remains something almost no automated system does reliably, because it requires information a phone call simply cannot capture.</p>

            <h2 id="three-tools" className={h2}>Three Different Tools Get Lumped Together, and They Shouldn't Be</h2>
            <p className={p}>Much of the confusion in this space stems from treating <Link href="/industries/automotive" className={link}>"AI for auto shops"</Link> as a single category. It is not. There are at least three distinct tools that solve different parts of a shop's workflow, and shop owners evaluating one often end up comparing it against the wrong competitor.</p>

            <h3 className={h3}>AI Receptionists</h3>
            <p className={p}>These answer <Link href="/blog/best-ai-phone-call-agent-with-background-noise" className={link}>phone calls</Link>, gather customer and vehicle information, check availability, and book appointments. This is the category this article is actually about.</p>

            <h3 className={h3}>AI Estimating Tools</h3>
            <p className={p}>Some shops, particularly body shops, already use AI to help generate or cross-check repair estimates against standard labor and parts databases. This has nothing to do with phone calls. It is a back-office tool used after a vehicle is already in the shop and being assessed, and some shop estimators use it specifically to catch line items a manual estimate might miss.</p>

            <h3 className={h3}>AI Diagnostic Tools</h3>
            <p className={p}>This is the least mature of the three. Genuinely reliable AI-driven vehicle diagnosis, based on a phone description of symptoms rather than an in-person inspection or code scan, is not something currently available at a level shops can rely on. Anyone marketing an "AI receptionist that diagnoses your car over the phone" should be treated with real skepticism.</p>
            <p className={p}>Understanding this distinction matters because it changes what constitutes a reasonable evaluation. If you are shopping for something to fix your missed-call problem, you are shopping for the first category, not the second or third, and vendors that blur these lines in their marketing are worth double-checking closely.</p>

            <h2 id="what-it-does" className={h2}>What an AI Auto Shop Receptionist Actually Does</h2>
            <p className={p}>The mechanism is straightforward once you separate it from the diagnosis question. A call comes in, and the AI answers immediately instead of ringing through to voicemail or an already-busy front desk.</p>
            <p className={p}>The system asks the caller what they need, whether that is a specific repair, a routine service like an oil change, or a general "something's wrong with my car" inquiry. It captures the vehicle's make, model, and year, along with a plain-language description of the issue, without attempting to diagnose anything from that description.</p>
            <p className={p}>From there, it checks real-time availability for bays and technicians and offers the caller a specific appointment slot. Once confirmed, the booking is added directly to the shop's schedule, and a summary is sent to the service writer so they walk into the appointment already knowing what the customer described, instead of starting from scratch.</p>
            <p className={p}>For anything outside this pattern, an unusually complex request, a warranty dispute, or a caller who specifically wants to speak to a person, the system routes the call to a human immediately rather than trying to force it through a script.</p>

            <h2 id="skeptics" className={h2}>Why Some Shop Owners Still Say No to This</h2>
            <p className={p}>Plenty of shop owners have a strong, specific objection: they want a human to answer every call, and they associate automated phone systems with the frustrating, rigid phone trees most people have dealt with at banks, insurance companies, and pharmacies.</p>
            <p className={p}>That reaction is not unreasonable. Older automated systems were built around narrow menu trees that broke down the moment a caller said anything unexpected, and the frustration people describe with those systems is real and well-earned.</p>
            <p className={p}>The distinction worth making is that a modern AI receptionist is a different category of technology entirely. It processes natural conversational language rather than routing based on button presses, and a well-configured one hands off to a person the instant a call needs judgment rather than trapping the caller in a menu. That does not make the skepticism wrong to hold. It makes it worth testing directly rather than assuming the old experience and the new one are the same thing.</p>

            <h2 id="pricing" className={h2}>What Shops Are Actually Paying</h2>
            <p className={p}>Marketing pages for phone automation tools tend to lead with dramatic savings numbers, so it is worth grounding this in what shop owners actually report paying.</p>
            <p className={p}>Some shop owners running <Link href="/blog/best-ai-voice-agents-small-business" className={link}>AI voice</Link> tools for their business report costs as low as $0.18 per minute, covering both inbound call answering and outbound campaigns. At that rate, a shop handling a few hundred minutes of calls a month is looking at a modest monthly bill, well below what a part-time front-desk hire or an outsourced call center would cost for the same coverage.</p>
            <p className={p}>Compare that to a remote call center handling inbound leads for a service business, which typically runs $2,500 to $4,000 a month, depending on call volume and hours of coverage, and is often still limited to standard business hours unless you pay for extended coverage. An AI receptionist covering the same volume, around the clock, typically costs a fraction of that.</p>

            <h3 className={h3}>Working Out the ROI for Your Shop</h3>
            <p className={p}>Every shop's numbers are different, but the formula is the same one worth running before committing to anything:</p>
            <p className={p}><strong className="text-black dark:text-white">Missed calls per month Ã— booking conversion rate Ã— average repair order value âˆ’ monthly receptionist cost = monthly return</strong></p>
            <p className={p}>As an example: a shop missing 20 calls a month, converting one in four of those into a booked appointment, at an average repair order value of $450, is looking at roughly $2,250 a month in recovered work. Against a flat-rate AI receptionist costing well under $300 a month, that return covers the cost several times over, even before accounting for the technician hours saved by not having someone leave a car mid-inspection to answer the phone.</p>
            <p className={p}>Run your own numbers using your actual missed-call volume and average ticket size rather than relying on an industry average, since shop-to-shop variation in both is significant.</p>

            <h2 id="configuration" className={h2}>The Software Is Only Half the Battle</h2>
            <p className={p}>A recurring, honest point from people who have actually deployed these systems in service businesses is that the AI tool itself does not determine success. What matters more is the configuration behind it: the call flow, the rules for when to escalate to a person, and what happens after the call ends.</p>
            <p className={p}>Two shops running the exact same AI receptionist can get very different results depending on whether someone actually tuned the escalation rules for their specific business, set up meaningful follow-up sequences, and reviewed real call transcripts to catch where the flow breaks down. A tool dropped in with default settings and never revisited underperforms one that gets even a few hours of setup attention.</p>
            <p className={p}>This is worth asking any vendor directly: what does onboarding actually involve, and who is responsible for tuning the call flow after the first week? If the answer is "nothing, it just works," treat that with the same skepticism you would apply to any other oversold claim.</p>

            <h2 className={h2}>Calls Aren't the Only Bottleneck</h2>
            <p className={p}>Phone volume at a repair shop is not limited to inquiries from new customers. Insurance desk review calls, status update requests, and outbound calls to customers about parts or approvals all compete for the same front-desk attention, and shops running high call volume report this adding up fast.</p>
            <p className={p}>Some shops address part of this by pairing phone handling with a separate texting tool, since a growing share of customers would rather receive a status update by text than wait on hold or play phone tag. An AI receptionist that also supports automated text follow-ups, appointment reminders, and status updates closes more of this gap than one that only handles inbound calls.</p>

            <h2 className={h2}>AI Should Augment Your Team, Not Replace It</h2>
            <p className={p}>The shops getting the most value from this technology are not using it to eliminate their front desk. They are using it to absorb incoming calls while the team is genuinely underwater, working bays and juggling phone lines at the same time.</p>
            <p className={p}>A system that answers around the clock, handles the routine scheduling questions, and asks the same structured intake questions every time takes pressure off the team without pretending to replace the judgment a real service writer brings to a complicated situation. The realistic framing is relief during the busiest hours, not staff replacement.</p>

            <h2 id="checklist" className={h2}>What to Look for Before Choosing One</h2>
            <p className={p}><strong className="text-black dark:text-white">Clear separation from diagnosis claims.</strong> Be wary of anything that claims to assess what is actually wrong with a vehicle based on a phone description. That capability does not yet reliably exist.</p>
            <p className={p}><strong className="text-black dark:text-white">Real scheduling integration, not just message-taking.</strong> Confirm it checks live availability and books directly, rather than just logging a callback request for someone to handle later.</p>
            <p className={p}><strong className="text-black dark:text-white">A visible escalation path.</strong> Confirm that calls that need a person, involve complex issues, concern warranty questions, or involve upset customers are routed to a human immediately rather than stuck in a script.</p>
            <p className={p}><strong className="text-black dark:text-white">Transparent, predictable pricing.</strong> Flat monthly pricing avoids the surprise bills that come with per-minute plans during your busiest weeks.</p>
            <p className={p}><strong className="text-black dark:text-white">Actual onboarding support.</strong> Since configuration matters more than the underlying AI model, ask specifically what setup and tuning support is included, not just what features exist on paper.</p>
            <p className={p}>If you are still deciding whether your shop's call volume justifies this kind of system at all, this <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>guide to signs your business needs an AI receptionist</Link> is a useful starting point, and this broader breakdown of <Link href="/blog/how-to-choose-best-ai-voice-agent-business" className={link}>choosing an AI voice agent</Link> covers the same evaluation questions in more general terms.</p>

            <h2 id="objections" className={h2}>Common Objections, Addressed Honestly</h2>
            <p className={p}><strong className="text-black dark:text-white">"My customers want to talk to a real person."</strong> Most callers care more about getting an immediate, useful response than about who or what is on the other end. A well-configured system routes anyone who explicitly asks for a person straight through, so this is a setup detail, not a reason to avoid the technology entirely.</p>
            <p className={p}><strong className="text-black dark:text-white">"My calls are too specific and technical for a bot to handle."</strong> The system is not trying to diagnose the technical issue. It is capturing what the customer describes, checking availability, and booking the visit, the same intake work a service writer does before ever touching the actual mechanical question.</p>
            <p className={p}><strong className="text-black dark:text-white">"I tried something like this years ago, and it was awful."</strong> Older automated phone systems and current conversational AI are not the same category of technology. That does not mean every current tool is good, but it is worth testing a modern option directly rather than ruling it out based on a much older experience.</p>

            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
            <div className="space-y-3 mb-10">
              {FAQ_ITEMS.map((item, index) => (
                <div key={item.q} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-black dark:text-white">{item.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === index && (
                    <div className="px-5 pb-5 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <h2 className={h2}>The Bottom Line</h2>
            <p className={p}>An AI auto shop receptionist answers calls, gathers vehicle and service details, and books appointments in real time, closing the gap that happens when a service writer is elbow-deep in an engine bay instead of standing next to the phone. It does not diagnose vehicles, and it is not the same tool as AI estimating software, even though shop owners often lump all three together in the same conversation.</p>
            <p className={p}>The shops seeing real results are treating this as a configuration project, not a plug-and-play purchase, and pairing it with a human team rather than trying to replace one.</p>

            <div className="not-prose rounded-2xl border border-red-500/25 bg-red-600 text-white p-6 sm:p-8 mt-10 mb-4 shadow-lg shadow-red-900/10">
              <h3 className="text-2xl font-bold mb-3">See It Answer a Call for Your Shop</h3>
              <p className="text-white/90 mb-5 leading-relaxed">
                <Link href="/" className="underline hover:no-underline">Callacy</Link> answers every call instantly, books directly into your schedule, and hands off anything that needs a person. Try Callacy free and see how many calls it catches this week.
              </p>
              <Link href="/contact-us" className="inline-flex items-center rounded-md bg-white px-5 py-3 text-sm font-bold text-red-700 hover:bg-red-50 transition-colors">
                Try Callacy Free
              </Link>
            </div>
          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
