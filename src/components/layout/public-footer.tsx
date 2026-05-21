import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaTiktok, FaTwitter } from "react-icons/fa";
import { Link, useLocation } from "wouter";


export default function PublicFooter() {
  const [location] = useLocation();
  const isUS = location === "/us" || location.startsWith("/us/");
  const p = (path: string) => isUS ? `/us${path}` : path;

    return (
     <footer role="contentinfo" aria-label="Callacy AI site footer" className="py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.webp" alt="Callacy AI logo" title="Callacy AI logo" width="36" height="36" loading="lazy" decoding="async" className="w-9 h-9 rounded-xl object-cover" />
                <span className="text-xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                  Callacy AI
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                The AI receptionist that turns your phone line into a working part of your business — not a place where leads go to die.
              </p>
             <div className="flex gap-4">
  <a
    href="https://www.facebook.com/share/1ADVJcQ5Ts/?mibextid=wwXIfr"
    aria-label="Callacy AI on Facebook"
    rel="noopener noreferrer"
    target="_blank"
    className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
    data-testid="link-facebook"
  >
    <FaFacebook className="w-5 h-5" aria-hidden="true" />

  </a>

  <a
    href="https://www.instagram.com/callacyofficial?igsh=cDFnMGZkdGU1bjc1&utm_source=qr"
    aria-label="Callacy AI on Instagram"
    rel="noopener noreferrer"
    target="_blank"
    className="text-muted-foreground hover:text-foreground  cursor-pointer transition-colors"
    data-testid="link-instagram"
  >
    <FaInstagram className="w-5 h-5" aria-hidden="true" />
  </a>

  <a
    href="https://x.com/callacyofficial?s=21"
    aria-label="Callacy AI on Twitter"
    rel="noopener noreferrer"
    target="_blank"
    className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
    data-testid="link-twitter"
  >
    <FaTwitter className="w-5 h-5" aria-hidden="true" />
  </a>

  <a
    href="https://www.linkedin.com/company/callacyai/about/?viewAsMember=true"
    aria-label="Callacy AI on LinkedIn"
    rel="noopener noreferrer"
    target="_blank"
    className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
    data-testid="link-linkedin"
  >
    <FaLinkedin className="w-5 h-5" aria-hidden="true" />
  </a>

  <a
    href="https://www.tiktok.com/@callacy.com?_r=1&_t=ZS-95t81IxXUrV"
    aria-label="Callacy AI on TikTok"
    rel="noopener noreferrer"
    target="_blank"
    className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
    data-testid="link-tiktok"
  >
    <FaTiktok className="w-5 h-5" aria-hidden="true" />
  </a>

  <a
    href="https://github.com/callacyai"
    aria-label="Callacy AI on GitHub"
    rel="noopener noreferrer"
    target="_blank"
    className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
    data-testid="link-github"
  >
    <FaGithub className="w-5 h-5" aria-hidden="true" />
  </a>
</div>
            </div>
            
            <nav aria-label="Product navigation">
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2" role="list">
                <li><Link href={p("/pricing")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-pricing">Pricing</Link></li>
                <li><Link href={p("/docs")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-api">API Docs</Link></li>
              </ul>
            </nav>

            <nav aria-label="Company navigation">
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2" role="list">
                <li><Link href={p("/about")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-about">About</Link></li>
                <li><Link href={p("/blog")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-blog">Blog</Link></li>
                {/* <li><Link href={p("/careers")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-careers">Careers</Link></li> */}
                <li><Link href={isUS ? "/us/contact-us" : "/contact"} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-contact">Contact</Link></li>
              </ul>
            </nav>

            <nav aria-label="Legal navigation">
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2" role="list">
                <li><Link href={p("/privacy")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-privacy">Privacy Policy</Link></li>
                <li><Link href={p("/terms")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-terms">Terms of Service</Link></li>
                <li><Link href={p("/security")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-security">Security</Link></li>
                <li><Link href={p("/gdpr")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-gdpr">GDPR</Link></li>
              </ul>
            </nav>
          </div>
          
          <div className="border-t border-border/50 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 Callacy AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    )
}