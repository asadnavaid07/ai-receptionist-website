import { Link, useLocation } from "wouter";
import ExploreAISummary from "@/components/blog/ExploreAISummary";

const IconFacebook = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const IconInstagram = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path fillRule="evenodd" d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10A5 5 0 0 1 12 7zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" clipRule="evenodd"/></svg>;
const IconTwitter = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
const IconLinkedin = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7H10V9h4v1.5A6 6 0 0 1 16 8zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>;
const IconTiktok = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.77 0 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-6.34 6.29 6.34 6.34 0 0 0 6.34 6.39 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.8-.06z"/></svg>;
const IconYoutube = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>;
const IconGithub =() => <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>;


export default function PublicFooter() {
  const [location] = useLocation();
  const isAU = location === "/au" || location.startsWith("/au/");
  const isUK = location === "/uk" || location.startsWith("/uk/");
  const isCA = location === "/ca" || location.startsWith("/ca/");
  const isNZ = location === "/nz" || location.startsWith("/nz/");
  const isUS = !isAU && !isUK && !isCA && !isNZ;
  const regionPrefix = isUK ? "/uk" : isAU ? "/au" : isCA ? "/ca" : isNZ ? "/nz" : "";
  const p = (path: string) => `${regionPrefix}${path}`;
  const contactHref = isAU ? "/au/contact" : isUK ? "/uk/contact" : "/contact-us";

    return (
     <footer
      role="contentinfo"
      aria-label="Callacy AI site footer"
      className="relative overflow-hidden border-t border-slate-200 bg-background pt-16 pb-8 dark:border-white/10"
    >
      {/* Lit top edge + a low red bloom, matching the section hairlines used
          up the page. Decorative only. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(220,38,38,0.07),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(220,38,38,0.16),transparent_70%)]"
      />
        <div className="relative z-10 mx-auto max-w-[1350px] px-4 sm:px-6 lg:px-6 2xl:px-0">
          <div className="mb-12 grid gap-10 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-14">
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <img src="/logo-64.webp" alt="Callacy AI logo" title="Callacy AI logo" width="36" height="36" loading="lazy" decoding="async" className="h-10 w-10 rounded-xl object-cover ring-1 ring-black/5 dark:ring-white/10" />
                <span className="bg-gradient-to-r from-red-600 to-rose-700 bg-clip-text font-display text-xl font-bold text-transparent">
                  Callacy AI
                </span>
              </div>
              <p className="mb-5 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                The AI receptionist that turns your phone line into a working part of your business — not a place where leads go to die.
              </p>
              <ExploreAISummary
                compact
                url={`https://callacy.com${location}`}
                title={typeof document !== "undefined" ? document.title : "Callacy AI"}
              />
             <div className="mt-5 flex flex-wrap gap-2.5">
  <a
    href="https://www.facebook.com/share/1ADVJcQ5Ts/?mibextid=wwXIfr"
    aria-label="Callacy AI on Facebook"
    rel="noopener noreferrer"
    target="_blank"
    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/12 dark:text-slate-400 dark:hover:text-red-300"
    data-testid="link-facebook"
  >
    <IconFacebook />

  </a>

  <a
    href="https://www.instagram.com/callacyofficial?igsh=cDFnMGZkdGU1bjc1&utm_source=qr"
    aria-label="Callacy AI on Instagram"
    rel="noopener noreferrer"
    target="_blank"
    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/12 dark:text-slate-400 dark:hover:text-red-300"
    data-testid="link-instagram"
  >
    <IconInstagram />
  </a>

  <a
    href="https://x.com/callacyofficial?s=21"
    aria-label="Callacy AI on Twitter"
    rel="noopener noreferrer"
    target="_blank"
    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/12 dark:text-slate-400 dark:hover:text-red-300"
    data-testid="link-twitter"
  >
    <IconTwitter />
  </a>

  <a
    href="https://www.linkedin.com/company/callacyai/about/?viewAsMember=true"
    aria-label="Callacy AI on LinkedIn"
    rel="noopener noreferrer"
    target="_blank"
    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/12 dark:text-slate-400 dark:hover:text-red-300"
    data-testid="link-linkedin"
  >
    <IconLinkedin />
  </a>

  <a
    href="https://www.tiktok.com/@callacy.com?_r=1&_t=ZS-95t81IxXUrV"
    aria-label="Callacy AI on TikTok"
    rel="noopener noreferrer"
    target="_blank"
    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/12 dark:text-slate-400 dark:hover:text-red-300"
    data-testid="link-tiktok"
  >
    <IconTiktok />
  </a>

  <a
    href="https://www.youtube.com/@CallAcyOfficial"
    aria-label="Callacy AI on YouTube"
    rel="noopener noreferrer"
    target="_blank"
    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/12 dark:text-slate-400 dark:hover:text-red-300"
    data-testid="link-youtube"
  >
    <IconYoutube />
  </a>
</div>
            </div>

            {/* Columns flow into whatever space they need, so a region with
                five nav blocks and one with seven both stay even. The old grid
                hardcoded 6 or 7 columns per region and left a ragged row
                whenever the count did not match. */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 xl:grid-cols-6">
            <nav aria-label="Product navigation">
              <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Product</h4>
              <ul className="space-y-2" role="list">
                <li><Link href={p("/pricing")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-pricing">Pricing</Link></li>
                <li><Link href={p("/how-it-works")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-how-it-works">How It Works</Link></li>
                <li><Link href={p("/docs")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-api">API Docs</Link></li>
              </ul>
            </nav>

            <nav aria-label="Company navigation">
              <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Company</h4>
              <ul className="space-y-2" role="list">
                <li><Link href={p("/about")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-about">About</Link></li>
                <li><Link href={p("/blog")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-blog">Blog</Link></li>
                {/* /trending is a single global page, so it is intentionally unprefixed. */}
                <li><Link href="/trending" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-trending">Trending News</Link></li>
                <li><Link href={contactHref} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-contact">Contact</Link></li>
                <li><Link href={p("/careers")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-careers">Careers</Link></li>
                 <li><Link href={p("/testimonials")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-testimonials">Testimonials</Link></li>
                {/* Like /trending, a single global page — intentionally unprefixed. */}
                <li><Link href="/case-studies" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-case-studies">Case Studies</Link></li>
              </ul>
            </nav>

            <nav aria-label="Legal navigation">
              <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Legal</h4>
              <ul className="space-y-2" role="list">
                <li><Link href={p("/privacy")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-privacy">Privacy Policy</Link></li>
                <li><Link href={p("/terms")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-terms">Terms of Service</Link></li>
                <li><Link href="/account-deletion" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-account-deletion">Account Deletion</Link></li>
                <li><Link href={p("/security")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-security">Security</Link></li>
                <li><Link href={p("/gdpr")} className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-gdpr">GDPR</Link></li>
              </ul>
            </nav>
            {isAU && (

              <nav aria-label="Industries">
              <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Industries</h4>
              <ul className="space-y-2" role="list">
              <li><Link href="/au/industries/healthcare" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-privacy"> Healthcare   </Link></li>
              <li><Link href="/au/industries/financial-services" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-terms">Financial Services</Link></li>
              <li><Link href="/au/industries/legal" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-security">Legal</Link></li>
              <li><Link href="/au/industries/real-estate" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-gdpr">Real Estate</Link></li>
              
               <li><Link href="/au/industries/tradies" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-gdpr">Tradies</Link></li>
                <li><Link href="/au/industries/recruitment-hr" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-gdpr">Recruitment & HR</Link></li>
               </ul>
              </nav>
    )
            }
            {isAU && (

              <nav aria-label="Industries">
              <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white"> Solutions</h4>
              <ul className="space-y-2" role="list">
              <li><Link href="/au/solutions/ai-phone-answering" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-privacy"> AI Phone Answering </Link></li>
              <li><Link href="/au/solutions/ai-appointment-booking" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-terms">AI Appointment Booking</Link></li>
              <li><Link href="/au/solutions/ai-lead-qualification" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-security">AI Lead Qualification</Link></li>
              <li><Link href="/au/solutions/ai-outbound-calling" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-gdpr"> AI Outbound Calling</Link></li>
              
               <li><Link href="/au/solutions/ai-workflow-automation" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-gdpr">AI Workflow Automation</Link></li>
                <li><Link href="/au/solutions/ai-customer-support" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-gdpr">AI Customer Support</Link></li>
               </ul>
              </nav>
    )
            }
            {isUK && (
  <nav aria-label="Industries">
    <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Industries</h4>
    <ul className="space-y-2" role="list">
      <li>
        <Link href="/uk/industries/healthcare" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Healthcare
        </Link>
      </li>
      <li>
        <Link href="/uk/industries/dental" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Dental
        </Link>
      </li>
      <li>
        <Link href="/uk/industries/legal" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Legal
        </Link>
      </li>
      <li>
        <Link href="/uk/industries/real-estate" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Real Estate
        </Link>
      </li>
      <li>
        <Link href="/uk/industries/hvac" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          HVAC
        </Link>
      </li>
      <li>
        <Link href="/uk/industries/plumbing" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Plumbing
        </Link>
      </li>
    </ul>
  </nav>
)}

{isUK && (
  <nav aria-label="Solutions">
    <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Solutions</h4>
    <ul className="space-y-2" role="list">
      <li>
        <Link href="/uk/solutions/ai-phone-answering" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Phone Answering
        </Link>
      </li>
      <li>
        <Link href="/uk/solutions/ai-appointment-booking" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Appointment Booking
        </Link>
      </li>
      <li>
        <Link href="/uk/solutions/ai-lead-qualification" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Lead Qualification
        </Link>
      </li>
      <li>
        <Link href="/uk/solutions/ai-outbound-calling" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Outbound Calling
        </Link>
      </li>
      <li>
        <Link href="/uk/solutions/ai-workflow-automation" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Workflow Automation
        </Link>
      </li>
      <li>
        <Link href="/uk/solutions/ai-call-center" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Call Center
        </Link>
      </li>
    </ul>
  </nav>
)}

{isUS && (
  <nav aria-label="Industries">
    <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Industries</h4>
    <ul className="space-y-2" role="list">
      <li>
        <Link href="/industries/healthcare" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Healthcare
        </Link>
      </li>
      <li>
        <Link href="/industries/dental" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Dental
        </Link>
      </li>
      <li>
        <Link href="/industries/law-firm" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Law Firm
        </Link>
      </li>
      <li>
        <Link href="/industries/real-estate" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Real Estate
        </Link>
      </li>
      <li>
        <Link href="/industries/hvac" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          HVAC
        </Link>
      </li>
      <li>
        <Link href="/industries/plumbing" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          Plumbing
        </Link>
      </li>
    </ul>
  </nav>
)}

{isUS && (
  <nav aria-label="Solutions">
    <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Solutions</h4>
    <ul className="space-y-2" role="list">
      <li>
        <Link href="/solutions/ai-phone-answering" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Phone Answering
        </Link>
      </li>
      <li>
        <Link href="/solutions/ai-appointment-booking" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Appointment Booking
        </Link>
      </li>
      <li>
        <Link href="/solutions/ai-lead-qualification" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Lead Qualification
        </Link>
      </li>
      <li>
        <Link href="/solutions/ai-outbound-calling" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Outbound Calling
        </Link>
      </li>
      <li>
        <Link href="/solutions/ai-workflow-automation" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Workflow Automation
        </Link>
      </li>
      <li>
        <Link href="/solutions/ai-call-center" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">
          AI Call Center
        </Link>
      </li>
    </ul>
  </nav>
)}

{isUS && (
  <nav aria-label="Compare">
    <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Compare</h4>
    <ul className="space-y-2" role="list">
      <li><Link href="/comparison" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-comparison">All Comparisons</Link></li>
      <li><Link href="/ai-vs-human" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">AI vs Human</Link></li>
      <li><Link href="/comparison/Smithai-vs-goodcall" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white" data-testid="footer-link-vs-goodcall">Smith AI vs GoodCall</Link></li>
      <li><Link href="/alternative/smith-ai" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">Smith.ai Alternative</Link></li>
      <li><Link href="/alternative/ruby" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">Ruby Alternative</Link></li>
      <li><Link href="/area-code" className="inline-block text-sm text-slate-600 transition-colors duration-200 hover:text-red-600 dark:text-slate-300 dark:hover:text-white">Cities We Serve</Link></li>
    </ul>
  </nav>
)}
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row dark:border-white/10">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} Callacy AI. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link
                href={p("/privacy")}
                className="text-xs text-slate-500 transition-colors hover:text-red-600 dark:text-slate-400 dark:hover:text-white"
              >
                Privacy
              </Link>
              <Link
                href={p("/terms")}
                className="text-xs text-slate-500 transition-colors hover:text-red-600 dark:text-slate-400 dark:hover:text-white"
              >
                Terms
              </Link>
              <Link
                href={p("/security")}
                className="text-xs text-slate-500 transition-colors hover:text-red-600 dark:text-slate-400 dark:hover:text-white"
              >
                Security
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    )
}
