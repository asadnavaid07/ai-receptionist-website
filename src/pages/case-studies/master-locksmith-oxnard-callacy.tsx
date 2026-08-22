import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/case-studies/master-locksmith-oxnard-callacy";
const link = "font-semibold text-red-700 hover:underline dark:text-red-400";

const SECTIONS = [
  { id: "meet-daniel", label: "Meet Daniel, owner of Master Locksmith Oxnard" },
  { id: "receptionist-gap", label: "Why his receptionist was not enough" },
  { id: "march-15", label: "March 15: Daniel reached out to Callacy" },
  { id: "trial", label: "The trial: Callacy filled the gap" },
  { id: "natural", label: "The conversations felt natural" },
  { id: "april-10", label: "April 10: Daniel had his answer" },
  { id: "kept-receptionist", label: "Daniel kept his human receptionist" },
  { id: "why-89", label: "Why the $89 plan made sense" },
  { id: "crm", label: "Daniel also needed a CRM" },
  { id: "three-to-nine", label: "From 3 people to 9" },
  { id: "team-focus", label: "The team stays focused on locksmith jobs" },
  { id: "customers", label: "Customers still get someone to talk to" },
  { id: "two-months", label: "Two months later" },
  { id: "results", label: "The results" },
  { id: "takeaway", label: "Daniel's biggest takeaway" },
  { id: "whats-next", label: "What's next for Master Locksmith Oxnard?" },
  { id: "advice", label: "Daniel's advice to other locksmith owners" },
  { id: "journey", label: "Master Locksmith Oxnard's Callacy journey" },
  { id: "bottom-line", label: "The bottom line" },
];

const STATS = [
  { value: "3 → 9", label: "Team growth" },
  { value: "$200 → $89", label: "Receptionist cost to Callacy plan" },
  { value: "2 months", label: "Continued use, no major issues" },
];

const GLANCE = [
  { value: "3 → 9", label: "Master Locksmith Oxnard grew from a three person team to nine." },
  { value: "$200 → $89", label: "Daniel was spending around $200 on morning receptionist coverage and chose Callacy's $89 plan." },
  { value: "March 15 → April 10", label: "Daniel went from starting the free trial to deciding Callacy solved his missed call problem." },
  { value: "2 months", label: "Daniel continued using Callacy with no major issues." },
  { value: "CRM included", label: "Daniel received access to a CRM without paying an additional fee." },
];

const RESULTS = [
  { before: "3 person team", after: "Team grew to 9" },
  { before: "Human receptionist for around 5 hours", after: "Receptionist plus Callacy coverage" },
  { before: "Around $200 receptionist cost", after: "$89 Callacy plan" },
  { before: "Limited night coverage", after: "Calls handled after receptionist hours" },
  { before: "Calls could go unanswered during busy jobs", after: "Calls handled while the team works" },
  { before: "No CRM", after: "CRM included" },
  { before: "Daniel worried about missed opportunities", after: "More reliable call coverage" },
];

const JOURNEY = [
  { date: "March 15", title: "Free trial started", body: "Daniel started the free trial." },
  { date: "April 10", title: "Decision made", body: "Daniel decided to continue using Callacy." },
  { date: "$200", title: "Human receptionist", body: "Approximate cost of his human receptionist." },
  { date: "$89", title: "Callacy plan", body: "The plan Daniel chose after the trial." },
  { date: "3 → 9", title: "Team growth", body: "Master Locksmith Oxnard grew from three people to nine." },
  { date: "2 months", title: "Continued use", body: "Daniel's experience using Callacy." },
  { date: "CRM included", title: "No extra tooling", body: "No additional CRM cost." },
];

/* Sidebar index that tracks the reader's position through the story. */
function TableOfContents() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);

  useEffect(() => {
    const els = SECTIONS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
  };

  return (
    <aside className="sticky top-24 hidden w-72 shrink-0 self-start lg:block">
      <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="border-b border-gray-200 pb-3 text-[15px] font-bold text-gray-900 dark:border-white/10 dark:text-white">
          Table of contents
        </p>
        <ol className="mt-3 flex max-h-[26rem] flex-col gap-0.5 overflow-y-auto pr-1">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className={`w-full rounded-md px-2 py-1.5 text-left text-[13px] leading-snug transition-colors hover:bg-red-500/5 ${
                  activeId === id
                    ? "font-bold text-red-700 dark:text-red-400"
                    : "text-gray-600 dark:text-gray-400"
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}

/* Daniel's own words, set apart from the narration around them. */
function Quote({ children, who }: { children: React.ReactNode; who?: string }) {
  return (
    <figure className="my-6 rounded-r-xl border-l-4 border-red-600 bg-red-50/70 px-6 py-5 dark:border-red-500 dark:bg-red-950/20">
      <blockquote className="space-y-3 text-[16px] italic leading-8 text-gray-800 dark:text-gray-200">
        {children}
      </blockquote>
      {who && (
        <figcaption className="mt-4 text-[13.5px] font-bold text-gray-900 dark:text-white">{who}</figcaption>
      )}
    </figure>
  );
}

/* Shared paragraph rhythm for the narration. */
const P = "mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300";
const PB = "mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white";
const H2 = "mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500";

export default function MasterLocksmithOxnardCaseStudy() {
  return (
    <PublicPageLayout
      title="How a Locksmith Business Stopped Missing Calls & Grew 3x [Case Study]"
      description="Daniel, owner of Master Locksmith Oxnard, was losing customers to missed calls every night. See how 24/7 coverage grew his team from 3 to 9."
    >
      <div className="min-h-screen bg-[#f6f6fb] text-gray-900 dark:bg-black dark:text-white">
        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section className="px-4 pt-10 sm:pt-14">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px]">
              <Link href="/case-studies" className="font-semibold text-red-700 underline hover:no-underline dark:text-red-400">
                AI Case Studies
              </Link>
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-gray-400" />
              <span className="font-semibold text-gray-900 dark:text-white">Master Locksmith Oxnard Case Study</span>
            </nav>

            <h1 className="mt-7  text-3xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              How Master Locksmith Oxnard stopped missing customer calls with Callacy
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-500 dark:text-gray-400">
              <span>Case Study</span>
              <span>Locksmith</span>
              <span>August 21, 2026</span>
            </div>

            {/* The hero art is a square logo, so it sits contained on a card
                rather than being cropped to a 16:9 photo band. */}
            <figure className="mt-8 max-w-xl">
              <img
                src="/casepictures/master-locksmith-oxnard-callacy.webp"
                alt="Master Locksmith Oxnard"
                loading="eager"
                width={500}
                height={500}
                className="mx-auto h-auto w-full  rounded-2xl border border-gray-200 bg-white object-contain p-6 shadow-xl shadow-gray-900/10 dark:border-white/10 dark:shadow-black/35"
              />
              <figcaption className="mt-3 text-[13px] text-gray-500 dark:text-gray-400">
                <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
                <a href="https://masterlocksmithusa.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  masterlocksmithusa.com
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Stats ───────────────────────────────────────────────────────── */}
        <section className="px-4 pt-10">
          <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3">
            {STATS.map(({ value, label }) => (
              <div key={label} className="rounded-2xl border border-gray-200 bg-white px-6 py-5 dark:border-white/10 dark:bg-white/[0.03]">
                <dt className="text-3xl font-extrabold tracking-tight text-red-700 sm:text-4xl dark:text-red-400">
                  {value}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium text-gray-500 dark:text-gray-400">{label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-16">
          <div className="flex items-start gap-10">
            <div className="min-w-0 flex-1">

              <section className="max-w-3xl">
                <p className={P}>
                  Master Locksmith Oxnard was growing, but Daniel had a problem that became harder to solve with every new customer.
                </p>
                <p className={PB}>Someone needed to answer the phone.</p>
                <p className={P}>
                  Daniel already had a human receptionist who worked around five hours each morning for about $200. But after her shift ended, nobody was available to consistently answer calls at night. During the day, Daniel and his{" "}
                  <Link href="/industries/locksmith" className={link}>locksmith</Link> team were often out on jobs, which made answering every call even harder.
                </p>
                <p className={P}>On March 15, Daniel decided to try Callacy.</p>
                <p className={P}>By April 10, he already knew he had found the coverage his business was missing.</p>

                <h2 className={H2}>Results at a glance</h2>
                <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                  {GLANCE.map(({ value, label }) => (
                    <div
                      key={value}
                      className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <dt className="text-2xl font-extrabold tracking-tight text-red-700 dark:text-red-400">{value}</dt>
                      <dd className="mt-1.5 text-[13.5px] leading-6 text-gray-600 dark:text-gray-400">{label}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <article className="max-w-3xl pt-2">

                <h2 id="meet-daniel" className={H2}>Meet Daniel, owner of Master Locksmith Oxnard</h2>

                <figure className="my-8">
                  <img
                    src="/casepictures/master-locksmith-oxnard-callacy-2.webp"
                    alt="Daniel, owner of Master Locksmith Oxnard, with his team"
                    loading="lazy"
                    className="w-full rounded-2xl border border-gray-200 object-cover dark:border-white/10"
                  />
                  <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
                    <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
                    <a href="https://masterlocksmithusa.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      masterlocksmithusa.com
                    </a>
                  </figcaption>
                </figure>

                <p className={P}>
                  Daniel runs Master Locksmith Oxnard with a team that spends most of its day helping customers in the field.
                </p>
                <p className={P}>
                  As the business grew, Daniel decided to extend the company's working hours so customers had more opportunities to reach them.
                </p>
                <p className={P}>That decision brought more business, but it also created a new challenge.</p>
                <p className={PB}>The phone kept ringing after the receptionist had finished for the day.</p>

                <Quote who="Daniel">
                  <p>"I already had a receptionist in the morning. She worked around five hours and I paid about $200."</p>
                  <p>"The problem started after that. We had extended our hours, but at night there was nobody available to answer the phone."</p>
                </Quote>

                <p className={P}>During the day, Daniel faced another problem.</p>
                <p className={P}>His locksmith team was rarely sitting in an office.</p>

                <Quote who="Daniel">
                  <p>"There were only three of us at the time, and most of the day we were out working."</p>
                  <p>"Sometimes all three of us were busy with customers. We couldn't just stop a job every time the phone rang."</p>
                </Quote>

                <p className={P}>For Daniel, that created a direct business risk.</p>

                <Quote who="Daniel">
                  <p>"If somebody calls a locksmith and nobody answers, they can easily call another company. Especially if they need help urgently."</p>
                </Quote>

                <p className={P}>
                  Daniel did not want to spend more money bringing in customers only to lose them because nobody picked up the phone.
                </p>

                <h2 id="receptionist-gap" className={H2}>Why his receptionist was not enough</h2>
                <p className={P}>Daniel's receptionist helped cover the morning, but she could not cover the entire day.</p>
                <p className={P}>
                  Hiring another person for the evening and night would increase his costs, and Daniel still had the problem of calls coming in while his technicians were working.
                </p>
                <p className={PB}>He needed coverage, not another complicated staffing problem.</p>
                <p className={P}>That led him to Callacy.</p>

                <h2 id="march-15" className={H2}>March 15: Daniel reached out to Callacy</h2>
                <p className={P}>On March 15, Daniel explained his situation to the Callacy team.</p>

                <Quote who="Daniel">
                  <p>"I have someone answering calls in the morning, but once she leaves, nobody is available."</p>
                  <p>"We've extended our working hours, so I need something that can handle the phone at night."</p>
                  <p>"During the day, my team is also busy. I don't want my technicians stopping their work just to answer calls."</p>
                </Quote>

                <p className={P}>
                  The Callacy team suggested that Daniel try the{" "}
                  <a href={APP_SIGNUP} target="_blank" rel="noopener noreferrer" className={link}>free trial</a>.
                </p>

                <Quote who="Callacy">
                  <p>"You can try Callacy and see how it handles your calls. It can speak with customers, answer their questions, collect their information, and help with scheduling when your team isn't available."</p>
                </Quote>

                <p className={P}>Daniel had one concern.</p>

                <Quote who="Daniel">
                  <p>"My biggest concern was how it would sound. I didn't want my customers talking to something that felt like a robot."</p>
                </Quote>

                <p className={P}>That was important to Daniel.</p>
                <p className={P}>
                  A locksmith customer might call because they are locked out, dealing with a broken lock, or facing another urgent problem.
                </p>
                <p className={P}>Daniel wanted the conversation to feel helpful and natural.</p>
                <p className={P}>So he decided to try it.</p>

                <h2 id="trial" className={H2}>The trial: Callacy filled the gap</h2>
                <p className={P}>Daniel kept his existing setup.</p>
                <p className={P}>His receptionist continued handling calls during the morning.</p>
                <p className={P}>His locksmith team continued doing what they had always done.</p>
                <p className={PB}>Callacy stepped in when nobody else could answer.</p>
                <p className={P}>Daniel quickly noticed that he no longer had to worry about every incoming call.</p>

                <Quote who="Daniel">
                  <p>"That was the first big difference for me."</p>
                  <p>"Before, if my receptionist was gone and all three of us were working, I knew we were probably missing calls."</p>
                  <p>"Now, if we're busy, Callacy can handle the call."</p>
                </Quote>

                <p className={P}>The change was simple, but it removed a lot of pressure from Daniel.</p>
                <p className={P}>His technicians could stay focused on the customers they were already helping.</p>

                <h2 id="natural" className={H2}>The conversations felt natural</h2>
                <p className={P}>Daniel expected the system to sound automated.</p>
                <p className={P}>Instead, he found the conversations much more natural than he expected.</p>

                <Quote who="Daniel">
                  <p>"I was honestly surprised by how natural it sounded."</p>
                  <p>"It wasn't like the old phone systems where you have to press one, then press two, and keep going through a menu."</p>
                </Quote>

                <p className={P}>Customers could explain what they needed and continue the conversation.</p>
                <p className={P}>
                  For Daniel, that made Callacy feel less like a{" "}
                  <Link href="/blog/ai-voice-agent-vs-traditional-ivr-small-business" className={link}>traditional automated phone system</Link>{" "}
                  and more like another layer of support for the business.
                </p>

                <h2 id="april-10" className={H2}>April 10: Daniel had his answer</h2>
                <p className={P}>Daniel started his trial on March 15.</p>
                <p className={P}>
                  By April 10, he already knew Callacy was solving the problem he had originally contacted them about.
                </p>

                <Quote who="Callacy">
                  <p>"You've been using Callacy for a few weeks now. How has it been?"</p>
                </Quote>

                <Quote who="Daniel">
                  <p>"Honestly, it's been really good."</p>
                  <p>"I don't have to worry about me or my team picking up the phone while we're working."</p>
                  <p>"Before, I knew good customers could slip away when nobody answered. Now there's someone there to handle the call."</p>
                </Quote>

                <p className={P}>Daniel did not need to wait until the end of the free trial.</p>
                <p className={PB}>He had already seen enough.</p>

                <h2 id="kept-receptionist" className={H2}>Daniel kept his human receptionist</h2>
                <p className={P}>Callacy did not replace Daniel's receptionist.</p>
                <p className={PB}>It gave her support.</p>
                <p className={P}>
                  She continued working during the morning, while Callacy covered the hours when she was unavailable.
                </p>

                <Quote who="Daniel">
                  <p>"I'm still keeping my receptionist. She does a good job."</p>
                  <p>"Callacy just covers the hours when she's not there."</p>
                  <p>"And if we're all busy during the day, I don't have to pull someone away from a job just to answer the phone."</p>
                </Quote>

                <p className={P}>That combination worked better for Daniel than hiring another person.</p>

                <h2 id="why-89" className={H2}>Why the $89 plan made sense</h2>
                <p className={P}>Daniel was already spending around $200 on his receptionist.</p>
                <p className={P}>
                  Callacy cost him <Link href="/pricing" className={link}>$89</Link>.
                </p>

                <Quote who="Daniel">
                  <p>"I was paying around $200 for five hours of receptionist coverage."</p>
                  <p>"If I wanted someone else to cover the evening and night, I'd have to pay more."</p>
                  <p>"For $89, Callacy gave me another option without hiring another person."</p>
                </Quote>

                <p className={P}>For Daniel, the value came from the coverage.</p>
                <p className={P}>
                  He could keep his receptionist, keep his team in the field, and still have someone available to handle calls outside those hours.
                </p>

                <h2 id="crm" className={H2}>Daniel also needed a CRM</h2>
                <p className={P}>Before using Callacy, Daniel did not have a CRM.</p>
                <p className={P}>That created another gap as the business grew.</p>

                <Quote who="Daniel">
                  <p>"I didn't have a CRM before, so I also needed somewhere to keep customer information organized."</p>
                </Quote>

                <p className={P}>
                  Callacy provided its <Link href="/solutions/ai-crm-platform" className={link}>CRM</Link> without an additional charge.
                </p>

                <Quote who="Daniel">
                  <p>"That was another thing I liked. I didn't have to go and pay for another system."</p>
                </Quote>

                <p className={P}>
                  Now Daniel could manage customer information alongside the calls instead of adding another separate tool to his business.
                </p>

                <h2 id="three-to-nine" className={H2}>From 3 people to 9</h2>
                <p className={P}>When Daniel started using Callacy, Master Locksmith Oxnard had three people.</p>
                <p className={P}>The business continued growing, and the team eventually reached nine.</p>
                <p className={P}>
                  Daniel does not credit Callacy alone for that growth. Instead, he found that reliable call coverage became even more important as the company expanded.
                </p>

                <Quote who="Daniel">
                  <p>"When we were three people, we were already busy."</p>
                  <p>"Now we're nine, so there are even more people out working."</p>
                  <p>"The bigger the team gets, the harder it becomes to have somebody available for every call."</p>
                </Quote>

                <p className={P}>
                  Callacy gave Daniel a way to handle that additional demand without asking technicians to stop working whenever the phone rang.
                </p>

                <h2 id="team-focus" className={H2}>The team stays focused on locksmith jobs</h2>
                <p className={P}>This became one of the biggest day to day benefits for Daniel.</p>

                <Quote who="Daniel">
                  <p>"If I'm at a customer's house working on a lock, I want to finish that job."</p>
                  <p>"I don't want to stop halfway through because someone is calling."</p>
                  <p>"Now I can focus on the customer in front of me and know that the call is being handled."</p>
                </Quote>

                <p className={P}>That meant fewer interruptions for the team and less pressure on Daniel.</p>

                <h2 id="customers" className={H2}>Customers still get someone to talk to</h2>
                <p className={P}>Daniel also cared about what happened on the other side of the call.</p>
                <p className={P}>
                  Before Callacy, a customer who called at the wrong time might simply get no answer.
                </p>
                <p className={P}>
                  Now, the customer can speak with someone, explain what they need, and move forward with the conversation.
                </p>

                <Quote who="Daniel">
                  <p>"I don't want customers getting frustrated because nobody answers."</p>
                  <p>"If someone needs a locksmith, they usually want help quickly."</p>
                  <p>"At least now they can explain what they need instead of just calling and getting nothing."</p>
                </Quote>

                <p className={P}>For Daniel, that helped protect the customer experience as the business grew.</p>

                <h2 id="two-months" className={H2}>Two months later</h2>
                <p className={P}>After around two months with Callacy, Daniel had not experienced any major issues.</p>

                <Quote who="Daniel">
                  <p>"I haven't had any major problems."</p>
                  <p>"If something does come up, I contact the team and they sort it out."</p>
                </Quote>

                <p className={P}>
                  Daniel appreciated having support available because he wanted to spend his time running the business, not troubleshooting his phone system.
                </p>

                {/* ── Results ─────────────────────────────────────────────── */}
                <h2 id="results" className={H2}>The results</h2>
                <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10">
                  <table className="w-full border-collapse bg-white dark:bg-white/[0.03]">
                    <thead className="bg-zinc-900 dark:bg-zinc-800">
                      <tr>
                        <th className="p-4 text-left text-[13px] font-bold uppercase tracking-wide text-white">Before Callacy</th>
                        <th className="p-4 text-left text-[13px] font-bold uppercase tracking-wide text-white">After Callacy</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RESULTS.map((row) => (
                        <tr key={row.before}>
                          <td className="w-1/2 border-b border-gray-100 p-4 align-top text-[14.5px] leading-6 text-gray-600 dark:border-white/5 dark:text-gray-400">
                            {row.before}
                          </td>
                          <td className="border-b border-gray-100 p-4 align-top text-[14.5px] font-bold leading-6 text-gray-900 dark:border-white/5 dark:text-white">
                            {row.after}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="takeaway" className={H2}>Daniel's biggest takeaway</h2>
                <p className={P}>Looking back, Daniel realized he did not need to replace his people.</p>
                <p className={PB}>He needed to fill the gaps.</p>

                <Quote who="Daniel">
                  <p>"My receptionist handles the morning. My team handles the locksmith jobs. Callacy handles the calls when nobody else is available."</p>
                  <p>"That's what I needed."</p>
                </Quote>

                <p className={P}>
                  That simple setup gave Daniel more confidence that customers could reach the business without pulling his technicians away from their work.
                </p>

                <h2 id="whats-next" className={H2}>What's next for Master Locksmith Oxnard?</h2>

                <figure className="my-8">
                  <img
                    src="/casepictures/master-locksmith-oxnard-callacy-3.webp"
                    alt="Master Locksmith Oxnard continuing to grow"
                    loading="lazy"
                    className="w-full rounded-2xl border border-gray-200 object-cover dark:border-white/10"
                  />
                  <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
                    <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
                    <a href="https://masterlocksmithusa.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      masterlocksmithusa.com
                    </a>
                  </figcaption>
                </figure>

                <p className={P}>
                  Master Locksmith Oxnard continues to grow, and Daniel expects the number of calls to grow with it.
                </p>
                <p className={P}>
                  His priority is to keep his technicians focused on customers while making sure the business remains easy to reach.
                </p>

                <Quote who="Daniel">
                  <p>"We're still growing, and I know the calls will keep growing too."</p>
                  <p>"I want my team focused on the jobs, not worrying about who is going to answer the phone."</p>
                  <p>"That's why Callacy makes sense for us."</p>
                </Quote>

                <h2 id="advice" className={H2}>Daniel's advice to other locksmith owners</h2>

                <Quote who="Daniel">
                  <p>"If you're missing calls because you're busy working, I'd give it a try."</p>
                  <p>"We started with the free trial, so I could see how it worked before paying for it."</p>
                  <p>"For us, it solved a problem we were dealing with every day."</p>
                </Quote>

                {/* ── Journey ─────────────────────────────────────────────── */}
                <h2 id="journey" className={H2}>Master Locksmith Oxnard's Callacy journey</h2>
                <ol className="mt-8 space-y-0 border-l border-gray-200 dark:border-white/10">
                  {JOURNEY.map(({ date, title, body }) => (
                    <li key={title} className="relative pb-8 pl-7 last:pb-0">
                      <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-red-700 dark:bg-red-500" />
                      <p className="text-[12px] font-black uppercase tracking-wider text-red-700 dark:text-red-400">{date}</p>
                      <p className="mt-1 text-[16px] font-bold text-gray-900 dark:text-white">{title}</p>
                      <p className="mt-1.5 text-[15px] leading-7 text-gray-600 dark:text-gray-400">{body}</p>
                    </li>
                  ))}
                </ol>

                <h2 id="bottom-line" className={H2}>The bottom line</h2>
                <p className={P}>Daniel already had a receptionist.</p>
                <p className={P}>He already had a hardworking locksmith team.</p>
                <p className={P}>
                  What he did not have was reliable coverage when those people were unavailable.
                </p>
                <p className={PB}>Callacy filled that gap.</p>
                <p className={P}>
                  His receptionist could handle the morning. His technicians could focus on their jobs. Customers could still reach the business after hours and when the team was busy.
                </p>
                <p className={P}>
                  For Daniel, that meant one less thing to worry about and one more way to keep Master Locksmith Oxnard moving as the business grew.
                </p>
              </article>

            </div>
            <TableOfContents />
          </div>
        </div>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(220,38,38,0.22),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
              Your team stays on the job. Callacy covers the phone.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-8 text-gray-300">
              Try Callacy free for one month, capped at 90 minutes, before connecting it to your business line — the
              same way Daniel did.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={APP_SIGNUP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-8 py-4 text-[15px] font-bold text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800"
              >
                Start free trial <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-8 py-4 text-[15px] font-bold text-white transition hover:bg-white/10"
              >
                Read more stories
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
}
