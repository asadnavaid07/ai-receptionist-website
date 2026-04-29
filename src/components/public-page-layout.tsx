import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import { useEffect } from "react";
import { APP_LOGIN, APP_SIGNUP } from "@/lib/api";

interface PublicPageLayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
  activeNav?: string;
}

export default function PublicPageLayout({ children, title, description, activeNav }: PublicPageLayoutProps) {
  useEffect(() => {
    const fullTitle = `${title} | Callacy AI`;
    document.title = fullTitle;

    const setMeta = (name: string, content: string, isProp = false) => {
      let el = document.querySelector(isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); el.setAttribute(isProp ? "property" : "name", name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };

    const pageUrl = window.location.href;

    setMeta("description", description);
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:url", pageUrl, true);
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.setAttribute("rel", "canonical"); document.head.appendChild(canonical); }
    canonical.setAttribute("href", pageUrl);
  }, [title, description]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-foreground">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer">
                <img src="/logo.png" alt="Callacy AI" className="w-9 h-9 rounded-xl object-cover" />
                <span className="text-xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                  Callacy AI
                </span>
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/#workflows" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Workflows</Link>
              <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
              <Link href="/blog" className={`text-sm transition-colors ${activeNav === "blog" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>Blog</Link>
              <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Docs</Link>
            </div>
            <div className="flex items-center gap-3">
              <a href={APP_LOGIN}>
                <Button variant="ghost" size="sm">Log In</Button>
              </a>
              <a href={APP_SIGNUP}>
                <Button size="sm" className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 shadow-lg shadow-red-700/25">
                  Start Free Trial
                </Button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {children}
      </main>

      <footer className="py-16 border-t border-border/50 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.png" alt="Callacy AI" className="w-9 h-9 rounded-xl object-cover" />
                <span className="text-xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Callacy AI</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">AI-powered voice agents that transform your business communications.</p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaTwitter className="w-5 h-5" /></a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaLinkedin className="w-5 h-5" /></a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaGithub className="w-5 h-5" /></a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="/voice-workflow-automation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Voice Workflow Automation</Link></li>
                <li><Link href="/missed-call-automation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Missed Call Automation</Link></li>
                <li><Link href="/white-label-ai-calling" className="text-sm text-muted-foreground hover:text-foreground transition-colors">White Label AI Calling</Link></li>
                <li><Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">API Docs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</Link></li>
                <li><Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy dPolicy</Link></li>
                <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
                <li><Link href="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Security</Link></li>
                <li><Link href="/gdpr" className="text-sm text-muted-foreground hover:text-foreground transition-colors">GDPR</Link></li>
                <li><Link href="/cookies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 text-center">
            <p className="text-sm text-muted-foreground">© 2026 Callacy AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
