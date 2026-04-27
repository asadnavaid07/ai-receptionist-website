import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const APP_BASE = "https://app.callacy.com";

export default function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { name: "Features", href: location === "/" ? "#features" : "/#features", isAnchor: true },
    { name: "Pricing", href: "/pricing", isAnchor: false },
    { name: "Blog", href: "/blog", isAnchor: false },
    { name: "Docs", href: "/docs", isAnchor: false },
  ];

  const handleAnchorClick = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50" data-testid="public-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src="/logo.png" alt="Callacy AI" className="w-8 h-8 rounded-lg object-contain" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-rose-500 bg-clip-text text-transparent">
                Callacy AI
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.isAnchor && location === "/" ? (
                <a key={link.name} href={link.href}
                  onClick={(e) => { e.preventDefault(); handleAnchorClick(link.href.replace("/#", "#")); }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {link.name}
                </a>
              ) : (
                <Link key={link.name} href={link.isAnchor ? "/#features" : link.href}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {link.name}
                  </span>
                </Link>
              )
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href={`${APP_BASE}/login`}>
              <Button variant="outline">Sign In</Button>
            </a>
            <a href={`${APP_BASE}/signup`}>
              <Button className="bg-gradient-to-r from-primary to-rose-600 hover:opacity-90">Get Started</Button>
            </a>
          </div>

          <button className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle mobile menu">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) =>
                link.isAnchor && location === "/" ? (
                  <a key={link.name} href={link.href}
                    onClick={(e) => { e.preventDefault(); handleAnchorClick(link.href.replace("/#", "#")); }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-2">
                    {link.name}
                  </a>
                ) : (
                  <Link key={link.name} href={link.isAnchor ? "/#features" : link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-2 block cursor-pointer"
                      onClick={() => setMobileMenuOpen(false)}>
                      {link.name}
                    </span>
                  </Link>
                )
              )}
              <div className="flex flex-col gap-2 pt-4 border-t border-border/50">
                <a href={`${APP_BASE}/login`}>
                  <Button variant="outline" className="w-full" onClick={() => setMobileMenuOpen(false)}>Sign In</Button>
                </a>
                <a href={`${APP_BASE}/signup`}>
                  <Button className="w-full bg-gradient-to-r from-primary to-rose-600 hover:opacity-90" onClick={() => setMobileMenuOpen(false)}>
                    Get Started
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
