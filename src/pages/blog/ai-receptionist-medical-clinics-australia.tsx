import { useState, useEffect } from "react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "why-miss",       label: "Why Clinics Miss So Many Calls" },
  { id: "cost",          label: "What Missed Calls Actually Cost" },
  { id: "what-changes",  label: "What Changes With an AI Receptionist" },
  { id: "privacy",       label: "Privacy Act Compliance" },
  { id: "cost-compare",  label: "AI vs Human Receptionist Cost" },
  { id: "faq",           label: "Frequently Asked Questions" },
  { id: "bottom-line",   label: "The Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <nav className="smb-toc-sidebar">
      <div className="smb-toc-heading">Contents</div>
      <ol className="smb-toc-list">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id} className={activeId === id ? "smb-toc-active" : ""}>
            <button onClick={() => scrollTo(id)}>
              <span className="smb-toc-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="smb-toc-label">{label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

const FAQ_ITEMS = [
  {
    q: "Will patients know they're speaking to an AI?",
    a: "Most patients care whether their call is answered and their appointment is booked correctly — not whether the voice is human or AI. Callacy's voice quality is designed to sound natural and conversational, with proper pacing and responses that reflect your clinic's specific information. Clinics can also choose to inform patients that they're speaking with an AI assistant.",
  },
  {
    q: "Can an AI receptionist book appointments into my existing practice management software?",
    a: "Yes, depending on the platform and integrations available. Callacy integrates with common scheduling systems to confirm and book real appointments during the call not just take a message for staff to act on later.",
  },
  {
    q: "Is AI phone answering compliant with Australian health privacy laws?",
    a: "It can be, but not automatically. Any AI tool handling patient calls must align with the Privacy Act 1988 and Australian Privacy Principles. Confirm data storage location, encryption standards, and breach notification processes with your provider before deploying in a clinical environment.",
  },
  {
    q: "What happens if a patient calls about something urgent or medical in nature?",
    a: "AI receptionists are designed for administrative tasks booking, FAQ responses, and call routing. They are not clinical tools. Callacy can be configured to recognise escalation triggers (such as descriptions of emergency symptoms) and route those calls appropriately, including advising callers to contact Triple Zero.",
  },
  {
    q: "What types of clinics benefit most from AI phone answering?",
    a: "GP practices, allied health clinics (physiotherapy, psychology, podiatry, occupational therapy), dental practices, specialist rooms, and bulk-billing clinics with high inbound call volume all see measurable benefit. Solo practitioners and small practices — where one receptionist genuinely can't manage peak-hour volume tend to see the fastest return.",
  },
];

export default function AIReceptionistMedicalClinicsAustralia() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Medical Clinics Australia | 24/7 Appointment Booking",
    description: "Australian medical clinics miss 23% of calls during business hours and far more after 6 PM. See how AI receptionists handle appointment booking 24/7, what it costs vs a human receptionist, and what the Privacy Act requires before you deploy one.",
    canonical: "https://callacy.com/au/blog/ai-receptionist-medical-clinics-australia",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/ai-receptionist-medical-clinics-australia"},"headline":"AI Receptionist for Medical Clinics Australia","description":"Australian medical clinics miss 23% of calls during business hours and far more after 6 PM. See how AI receptionists handle appointment booking 24/7, what it costs vs a human receptionist, and what the Privacy Act requires before you deploy one.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        :root {
          --brand-primary: #A93226; --brand-dark: #7B1D1D; --brand-soft: #FDF2F1;
          --bg: #FFFFFF; --bg-soft: #FAF8F7; --bg-card: #FFFFFF;
          --text: #1A1A1A; --text-muted: #5B6471; --text-light: #8A93A1;
          --border: #E8E2E0;
          --success-bg: #ECFDF5; --success: #047857; --success-text: #064E3B;
          --danger-bg: #FEF2F2; --danger: #DC2626;
          --info-bg: #FDF2F1; --info: #A93226;
          --radius-sm: 6px; --radius: 10px; --radius-lg: 14px;
        }
        .smb-page * { box-sizing: border-box; margin: 0; padding: 0; }
        .smb-page { font-family: 'Inter',-apple-system,BlinkMacSystemFont,sans-serif; background: var(--bg-soft); color: var(--text); line-height: 1.7; font-size: 16px; -webkit-font-smoothing: antialiased; }
        .smb-outer-wrap { max-width: 1380px; margin: 0 auto; padding: 0 24px; display: flex; gap: 48px; align-items: flex-start; }
        .smb-container { flex: 1; min-width: 0; background: var(--bg); padding: 48px 56px 80px; }
        .smb-breadcrumb { font-size: 13px; color: var(--text-light); margin-bottom: 24px; }
        .smb-breadcrumb a { color: var(--text-light); text-decoration: none; }
        .smb-breadcrumb a:hover { color: var(--brand-primary); }
        .smb-back-link { display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: var(--text-muted); text-decoration: none; margin-bottom: 20px; transition: color 0.15s; }
        .smb-back-link svg { width: 16px; height: 16px; }
        .smb-back-link:hover { color: var(--brand-primary); }
        .smb-page h1 { font-size: 38px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; margin-bottom: 16px; color: var(--text); }
        .smb-post-meta { display: flex; gap: 16px; align-items: center; font-size: 13px; color: var(--text-light); margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid var(--border); }
        .smb-author { display: flex; align-items: center; gap: 8px; }
        .smb-author-avatar { width: 28px; height: 28px; border-radius: 50%; background: var(--brand-primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; }
        .smb-direct-answer { background: var(--info-bg); border-left: 4px solid var(--info); border-radius: var(--radius); padding: 20px 24px; margin-bottom: 32px; font-size: 15.5px; line-height: 1.7; }
        .smb-page p { margin-bottom: 16px; color: var(--text); font-size: 16px; line-height: 1.75; }
        .smb-page h2 { font-size: 26px; font-weight: 700; letter-spacing: -0.01em; margin: 48px 0 16px; line-height: 1.3; }
        .smb-page h3 { font-size: 20px; font-weight: 600; margin: 32px 0 12px; line-height: 1.35; color: var(--text); }
        .smb-takeaways { background: var(--bg-soft); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px 28px; margin: 24px 0 40px; }
        .smb-takeaways-title { font-size: 18px; font-weight: 700; margin: 0 0 16px; display: flex; align-items: center; gap: 10px; }
        .smb-takeaways ul { list-style: none; padding: 0; margin: 0; }
        .smb-takeaways li { padding: 8px 0 8px 24px; position: relative; font-size: 14.5px; line-height: 1.6; color: var(--text-muted); }
        .smb-takeaways li::before { content: ''; position: absolute; left: 0; top: 14px; width: 12px; height: 2px; background: var(--brand-primary); border-radius: 2px; }
        .smb-takeaways li strong { color: var(--text); font-weight: 600; }
        .smb-ul { margin: 16px 0 24px; padding-left: 0; list-style: none; }
        .smb-ul li { padding: 8px 0 8px 28px; position: relative; font-size: 15.5px; line-height: 1.65; }
        .smb-ul li::before { content: '→'; position: absolute; left: 0; color: var(--brand-primary); font-weight: 700; }
        .smb-ul li strong { font-weight: 600; color: var(--text); }
        .smb-scenario { background: var(--bg-soft); border: 1px solid var(--border); border-left: 3px solid var(--brand-primary); border-radius: var(--radius); padding: 16px 20px; margin: 12px 0; }
        .smb-scenario p { margin: 0; font-size: 15px; line-height: 1.65; }
        .smb-scenario strong { color: var(--text); font-weight: 700; }
        .smb-table-wrap { margin: 24px 0 40px; border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
        .smb-table-wrap table { width: 100%; border-collapse: collapse; font-size: 14.5px; }
        .smb-table-wrap thead { background: var(--bg-soft); }
        .smb-table-wrap th { text-align: left; padding: 14px 20px; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); border-bottom: 1px solid var(--border); }
        .smb-table-wrap td { padding: 13px 20px; border-bottom: 1px solid var(--border); vertical-align: top; }
        .smb-table-wrap tr:last-child td { border-bottom: none; }
        .smb-table-wrap tr:nth-child(even) { background: var(--bg-soft); }
        .smb-table-wrap td:first-child { font-weight: 600; color: var(--text); }
        .smb-table-credit { font-size: 12px; color: var(--text-light); margin: -28px 0 32px; }
        .smb-callout { background: var(--danger-bg); border: 1px solid rgba(220,38,38,0.18); border-radius: var(--radius); padding: 18px 22px; margin: 20px 0 28px; }
        .smb-callout p { margin: 0; font-size: 14.5px; color: #7F1D1D; line-height: 1.65; }
        .smb-faq-item { border-bottom: 1px solid var(--border); }
        .smb-faq-item:first-child { border-top: 1px solid var(--border); }
        .smb-faq-btn { width: 100%; background: none; border: none; text-align: left; padding: 20px 0; font-size: 16.5px; font-weight: 600; color: var(--text); cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-family: inherit; gap: 16px; }
        .smb-faq-btn:hover { color: var(--brand-primary); }
        .smb-faq-icon { width: 28px; height: 28px; background: var(--bg-soft); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 18px; color: var(--text-muted); transition: transform 0.2s; }
        .smb-faq-icon.open { transform: rotate(45deg); }
        .smb-faq-answer { padding: 0 0 20px; color: var(--text-muted); font-size: 15px; line-height: 1.7; }
        .smb-bottom-line { background: var(--bg-soft); border-radius: var(--radius-lg); padding: 28px 32px; margin: 48px 0 32px; border-left: 4px solid var(--brand-primary); }
        .smb-bottom-line h2 { margin-top: 0; font-size: 22px; }
        .smb-toc-sidebar { width: 220px; flex-shrink: 0; position: sticky; top: 88px; align-self: flex-start; background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 22px 20px 20px; margin-top: 48px; }
        .smb-toc-heading { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-muted); margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
        .smb-toc-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1px; }
        .smb-toc-list li button { display: flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 7px 8px; border-radius: 6px; transition: background 0.15s; font-family: inherit; }
        .smb-toc-list li button:hover { background: rgba(169,50,38,0.06); }
        .smb-toc-num { font-size: 10px; color: var(--text-light); flex-shrink: 0; margin-top: 2px; transition: color 0.15s; }
        .smb-toc-label { font-size: 12.5px; line-height: 1.45; color: var(--text-muted); transition: color 0.15s; }
        .smb-toc-list li.smb-toc-active button { background: rgba(169,50,38,0.07); }
        .smb-toc-list li.smb-toc-active .smb-toc-num { color: var(--brand-primary); }
        .smb-toc-list li.smb-toc-active .smb-toc-label { color: var(--text); font-weight: 600; }

        /* Dark mode */
        .dark { --brand-soft: #2D1515; --bg: #111111; --bg-soft: #1A1A1A; --bg-card: #1C1C1C;
          --text: #F0F0F0; --text-muted: #9CA3AF; --text-light: #6B7280; --border: #2D2D2D;
          --success-bg: #052e16; --success: #34D399; --success-text: #A7F3D0;
          --danger-bg: #3B0A0A; --danger: #F87171; --info-bg: #2A1010; --info: #E57373; }
        .dark .smb-page { background: var(--bg-soft); }
        .dark .smb-container { background: var(--bg); }
        .dark .smb-toc-sidebar { background: var(--bg); }
        .dark .smb-takeaways { background: #1A1A1A; border-color: #2D2D2D; }
        .dark .smb-scenario { background: #1A1A1A; border-color: #2D2D2D; border-left-color: var(--brand-primary); }
        .dark .smb-table-wrap { border-color: #2D2D2D; }
        .dark .smb-table-wrap td, .dark .smb-table-wrap th { border-color: #2D2D2D; }
        .dark .smb-table-wrap thead { background: #252525; }
        .dark .smb-table-wrap tr:nth-child(even) { background: #1A1A1A; }
        .dark .smb-callout { background: rgba(220,38,38,0.1); border-color: rgba(248,113,113,0.2); }
        .dark .smb-callout p { color: #FCA5A5; }
        .dark .smb-faq-item { border-color: #2D2D2D; }
        .dark .smb-faq-icon { background: #252525; }
        .dark .smb-bottom-line { background: #1A1A1A; }

        /* In-content anchor links: brand red, lightened in dark mode for contrast. */
        .smb-link { color: var(--brand-primary); text-decoration: underline; text-underline-offset: 2px; }
        .smb-link:hover { color: var(--brand-dark); }
        .dark .smb-link { color: #E57373; }
        .dark .smb-link:hover { color: #FCA5A5; }

        @media (max-width: 960px) { .smb-toc-sidebar { display: none; } .smb-outer-wrap { display: block; padding: 0; } }
        @media (max-width: 720px) { .smb-container { padding: 32px 20px 60px; } .smb-page h1 { font-size: 28px; } .smb-page h2 { font-size: 22px; } }
      `}</style>

      <PublicHeader />
      <div className="smb-page">
        <div className="smb-outer-wrap">
          <div className="smb-container">

            <div className="smb-breadcrumb">
              <a href="/au">Home</a> &nbsp;›&nbsp; <a href="/au/blog">Blog</a> &nbsp;›&nbsp; AI Receptionist for Medical Clinics
            </div>

            <a href="/au/blog" className="smb-back-link mt-[10px]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Back to Blog
            </a>

            <h1>AI Receptionist for Medical Clinics Australia: Appointment Booking 24/7</h1>
            <img
              src="/BlogPictures/ai-receptionist-medical-clinics-australia.webp"
              alt="ai-receptionist-medical-clinics-australia"
              className="mb-[20px] w-[90%] rounded-xl"
            />
            <div className="smb-post-meta mt-6">
              <div className="smb-author">
                <div className="smb-author-avatar">C</div>
                <span>By Callacy Team</span>
              </div>
              <span>Published on June 25, 2026</span>
              <span>11 min read</span>
              <span>Australia</span>
            </div>

            <div className="smb-direct-answer">
              It's 7:30 PM on a Wednesday. A patient just finished work and wants to book a GP appointment for their child's recurring ear infection. Your clinic closed at 6. The phone rings out. By 7:32 PM, they've already called the next clinic on Google.
            </div>

            <p>This happens dozens of times a week at Australian medical clinics, and most practice managers have no idea how much it's costing them.</p>

            <div className="smb-takeaways">
              <p className="smb-takeaways-title">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A93226" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                Key Takeaways
              </p>
              <ul>
                <li>Over a quarter of Australians waited longer than acceptable for a GP appointment in 2024–25, according to the ABS. Missed calls and booking gaps are major reasons.</li>
                <li>The average salary for a medical receptionist in Australia is between $65,000 and $75,000 per year, including superannuation and leave entitlements (SEEK, 2026).</li>
                <li>An estimated 23% of calls to <Link href='/au/blog/ai-receptionist-medical-practice-sydney' className='smb-link'>medical practices</Link> go unanswered during standard business hours; that number jumps significantly after 6 PM.</li>
                <li><Link href='/au/blog/top-ai-receptionist-sydney'  className='smb-link'>AI receptionists</Link> handle appointment booking, FAQ responses, and after-hours calls at a fraction of the cost of an additional front desk hire.</li>
                <li>Every private-sector health service provider in Australia, including solo GPs, physiotherapy clinics, and allied health practices, must comply with the Privacy Act 1988, regardless of turnover.</li>
                <li>Callacy is built to handle patient calls naturally, book appointments in real time, and operate within Australian privacy obligations.</li>
              </ul>
            </div>

            {/* Section 1 */}
            <h2 id="why-miss">Why Australian Medical Clinics Miss So Many Calls</h2>
            <p>A medical receptionist in a busy clinic is managing four things at once: the patient at the front counter, the phone ringing, the appointment software, and the queue forming behind them. Something always slips.</p>
            <p>The problem isn't that receptionists aren't doing their jobs. It's that the job is structurally impossible during peak hours.</p>
            <p>The busiest call windows for Australian clinics:</p>

            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Time Window</th>
                    <th>Call Volume</th>
                    <th>Typically Covered?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>8:00 AM – 10:00 AM</td><td>Very High</td><td>Partially — staff arriving, mornings chaotic</td></tr>
                  <tr><td>12:00 PM – 1:30 PM</td><td>Moderate</td><td>Often not — lunch breaks, reduced staff</td></tr>
                  <tr><td>5:00 PM – 8:00 PM</td><td>High</td><td>No — clinic closed</td></tr>
                  <tr><td>Weekends</td><td>Moderate</td><td>No</td></tr>
                  <tr><td>Public Holidays</td><td>Low-Moderate</td><td>No</td></tr>
                </tbody>
              </table>
            </div>

            <p>Research across medical practices consistently shows that around 23% of calls go unanswered even during business hours. Solo GP practices and smaller allied health clinics tend to miss even more often exceeding 30%.</p>
            <p>The patients who call after 5 PM aren't casual inquiries. They're working adults who couldn't call earlier. They're parents whose child is unwell. They're people who finally found a moment. When those calls go to voicemail, most don't leave a message. They move on.</p>

            {/* Section 2 */}
            <h2 id="cost">What After-Hours Missed Calls Actually Cost a Clinic</h2>
            <p>Most practice managers track billable appointments. Almost none of the track lost appointments — because lost appointments don't appear in any report.</p>
            <p>Here's a simple way to calculate what your clinic is leaving on the table:</p>

            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Variable</th>
                    <th>Figure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Average inbound calls per month</td><td>400</td></tr>
                  <tr><td>Estimated unanswered rate (after hours + peak gaps)</td><td>30% = 120 missed calls</td></tr>
                  <tr><td>Percentage of missed calls that were booking attempts</td><td>50% = 60 potential appointments</td></tr>
                  <tr><td>Average Medicare bulk-billed consultation value</td><td>$42.85 (MBS 2026)</td></tr>
                  <tr><td>Average private consultation value</td><td>$85–$120</td></tr>
                  <tr><td>Conservative monthly revenue at risk</td><td>$2,570–$7,200</td></tr>
                  <tr><td>Annual revenue at risk</td><td>$30,840–$86,400</td></tr>
                </tbody>
              </table>
            </div>
            <p className="smb-table-credit">Monthly Revenue at Risk — Australian Medical Clinic (Example)</p>

            <p>These numbers are conservative. Specialist clinics, dental practices, and allied health providers with higher per-appointment values face significantly larger losses from the same missed-call rate.</p>
            <p>And that's before factoring in patient lifetime value. A family that can't reach your clinic on a Wednesday evening may not try again.</p>

            {/* Section 3 */}
            <h2 id="what-changes">What Changes When an AI Receptionist Handles the Phones</h2>
            <p>An AI receptionist doesn't replace your front desk team. It handles everything that falls outside their capacity after hours, during peak windows, and when all lines are busy simultaneously.</p>
            <p>Real scenarios where AI answering makes a direct difference:</p>

            <div className="smb-scenario">
              <p><strong>Scenario 1 — The after-hours booking:</strong> A patient calls at 7:45 PM to request a skin check appointment. The AI answers immediately, confirms available appointment slots in real time, books the appointment, and sends a confirmation SMS. The patient doesn't call a competitor. The appointment is in the system before your receptionist arrives the next morning.</p>
            </div>
            <div className="smb-scenario">
              <p><strong>Scenario 2 — The lunchtime rush:</strong> Three calls come in between 12:15 and 12:30 PM while your receptionist is on break. Normally, all three go to voicemail. With an AI receptionist, all three are answered simultaneously — one books an appointment, one gets directions to the clinic, one asks about bulk billing and is given an accurate answer based on your clinic's specific billing policy.</p>
            </div>
            <div className="smb-scenario">
              <p><strong>Scenario 3 — The prescription inquiry:</strong> A patient calls to ask whether they can get a repeat prescription over the phone. The AI answers the FAQ accurately in line with your clinic's policy and, if a follow-up appointment is needed, books it immediately.</p>
            </div>
            <div className="smb-scenario">
              <p><strong>Scenario 4 — The emergency redirect:</strong> A caller describes chest pain. The AI recognises the urgency, advises the caller to contact Triple Zero immediately, and flags the call for your staff to follow up. Routine calls are handled automatically. Emergencies are escalated appropriately.</p>
            </div>

            {/* Section 4 */}
            <h2 id="privacy">Privacy Act Compliance: What Australian Clinics Need to Know Before Using AI Phone Tools</h2>
            <p>This is the section most AI receptionist vendors skip. It matters more in <Link href='/au/industries/healthcare' className='smb-link'>healthcare</Link> than in any other industry.</p>
            <p>Under Australia's Privacy Act 1988, all private sector health service providers must comply with the Australian Privacy Principles (APPs) regardless of their annual turnover a solo GP, a small physio practice, or an allied health clinic is fully subject to the Act even if revenue sits well below $3 million.</p>
            <p>Health information under the Privacy Act is classified as "sensitive information" this includes not just clinical notes but also appointment records, Medicare details, and any personal information collected in the course of providing a health service.</p>
            <p>What this means when you use an AI phone receptionist:</p>
            <p>Any patient data collected during a call name, appointment reason, Medicare number, health concerns is health information under the Act. The platform handling that call must store, process, and transmit it in ways that comply with the Australian Privacy Principles.</p>
            <p>Key questions to ask any  <Link href='/au/blog/top-ai-receptionist-sydney'  className='smb-link'>AI receptionists</Link> provider before deploying in a medical setting:</p>
            <ul className="smb-ul">
              <li>Where is patient call data stored? (Must be in Australia or a jurisdiction with equivalent protections)</li>
              <li>Is call data encrypted in transit and at rest?</li>
              <li>Can patient data be deleted on request (APP 13)?</li>
              <li>Is there a data processing agreement in place?</li>
              <li>How is the system notified of a data breach? (NDB scheme obligations apply)</li>
            </ul>

            <div className="smb-callout">
              <p>In a landmark 2025 case, Australian Clinical Labs was ordered to pay a penalty of A$5.8 million for privacy breaches related to health information. The enforcement environment has tightened significantly. Clinics using AI tools that don't meet APP obligations carry real legal exposure.</p>
            </div>

            <p>Callacy operates in accordance with data storage and processing practices designed to align with the Australian Privacy Principles. Before deploying any AI phone tool in your clinic, confirm in writing that these obligations are met.</p>

            {/* Section 5 */}
            <h2 id="cost-compare">AI Receptionist vs. Human Medical Receptionist: The Real Cost Comparison</h2>
            <p>The comparison most clinics make is salary versus subscription. The real comparison is total cost versus total capability.</p>

            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Cost Category</th>
                    <th>Human Receptionist</th>
                    <th>AI Receptionist (Callacy)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Base salary</td><td>$65,000–$75,000</td><td>—</td></tr>
                  <tr><td>Superannuation (11.5%)</td><td>$7,475–$8,625</td><td>—</td></tr>
                  <tr><td>Annual leave (4 weeks)</td><td>$5,000–$5,769</td><td>—</td></tr>
                  <tr><td>Sick leave (10 days)</td><td>$2,500–$2,885</td><td>—</td></tr>
                  <tr><td>Recruitment / onboarding</td><td>$3,000–$8,000</td><td>—</td></tr>
                  <tr><td>Platform subscription</td><td>—</td><td>$1,068–$3,600/yr</td></tr>
                  <tr><td>After-hours coverage</td><td>Not included</td><td>Included</td></tr>
                  <tr><td>Simultaneous call handling</td><td>1 call at a time</td><td>Unlimited</td></tr>
                  <tr><td>Total annual cost</td><td>$82,975–$100,279</td><td>$1,068–$3,600</td></tr>
                </tbody>
              </table>
            </div>
            <p className="smb-table-credit">Human receptionist figures based on SEEK 2026 salary data and ABS superannuation rate of 11.5%. AI costs based on Callacy pricing.</p>

            <p>The most important line in that table isn't the cost difference. It's "after-hours coverage: not included." A human receptionist costs $80,000–$100,000 per year and handles approximately 40% of the hours when patients actually call. An AI receptionist covers 100% of those hours for a fraction of the cost.</p>
            <p>This doesn't mean removing your front desk team. It means your team focuses on in-clinic patient care, the work that actually requires a human, while AI handles the phone volume they physically can't manage.</p>

            {/* FAQ */}
            <h2 id="faq">Frequently Asked Questions</h2>
            <div>
              {FAQ_ITEMS.map((item, i) => (
                <div className="smb-faq-item" key={i}>
                  <button className="smb-faq-btn" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    {item.q}
                    <span className={`smb-faq-icon${openFaq === i ? ' open' : ''}`}>+</span>
                  </button>
                  {openFaq === i && <div className="smb-faq-answer">{item.a}</div>}
                </div>
              ))}
            </div>

            {/* Bottom line */}
            <div className="smb-bottom-line" id="bottom-line">
              <h2>The Bottom Line</h2>
              <p>Australian medical clinics don't have a staffing problem. They have a coverage problem. A receptionist who works 38 hours a week cannot answer calls that come in during the other 130 hours. Patients who can't get through don't wait. They find another clinic.</p>
              <p>An AI receptionist doesn't solve every challenge a medical practice faces. It solves one specific and expensive problem: calls that go unanswered because no one is available to answer them.</p>
              <p style={{marginBottom: 0}}>For clinics operating within Australia's Privacy Act obligations, the implementation requires care but the operational and financial case is straightforward. Every appointment booked after hours is an appointment that would have been lost.</p>
            </div>

          </div>
          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
