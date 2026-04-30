import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, GraduationCap, ShoppingCart, Scale, Plane, UtensilsCrossed, Car, Heart, Users, Globe, Wrench, Search, Shield } from "lucide-react";

const APP_BASE = "https://app.callacy.com";

export default function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { name: "Workflows", href: location === "/" ? "#workflows" : "/#workflows", isAnchor: true },
    { name: "How It Works", href: location === "/" ? "#nl-workflow" : "/#nl-workflow", isAnchor: true },
    { name: "Pricing", href: location === "/" ? "#pricing" : "/pricing", isAnchor: true },
    { 
      name: "Services", 
      isDropdown: true,
      items: [
        { name: "Education Agent", href: "/services/education-agent", icon: GraduationCap },
        { name: "E-commerce Agent", href: "/services/e-commerce-agent", icon: ShoppingCart },
        { name: "Legal Agent", href: "/services/legal-agent", icon: Scale },
        { name: "Travel Agent", href: "/services/travel-agent", icon: Plane },
        { name: "Food & Dining Agent", href: "/services/food-dining-agent", icon: UtensilsCrossed },
        { name: "Automotive Agent", href: "/services/automotive-agent", icon: Car },
        { name: "Fitness & Wellness Agent", href: "/services/fitness-wellness-agent", icon: Heart },
        { name: "Job Search Agent", href: "/services/job-search-agent", icon: Users },
        { name: "Government Services Agent", href: "/services/government-services-agent", icon: Globe },
        { name: "Home Services Agent", href: "/services/home-services-agent", icon: Wrench },
        { name: "Market Research Agent", href: "/services/market-research-agent", icon: Search },
        { name: "Security Agent", href: "/services/security-agent", icon: Shield },
      ]
    },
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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white  border-b border-border/50" data-testid="public-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src="/logo.png" alt="Callacy AI" className="w-8 h-8 rounded-lg object-contain" />
              <span className="text-xl font-semibold bg-gradient-to-r from-primary to-rose-500 bg-clip-text text-transparent">
                Callacy AI
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.isDropdown) {
                return (
                  <div 
                    key={link.name} 
                    className="relative group"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      className="flex items-center gap-1 text-md text-black hover:text-foreground transition-colors"
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg overflow-hidden z-50 transition-all duration-200 ${
                      servicesDropdownOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
                    }`}>
                      {link.items?.map((item) => (
                        <Link key={item.name} href={item.href}>
                          <span className="flex items-center gap-2 px-4 py-2 text-md text-black hover:text-foreground hover:bg-muted transition-colors cursor-pointer block">
                            {item.icon && <item.icon className="w-4 h-4" />}
                            {item.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              
              return link.isAnchor && location === "/" ? (
                <a key={link.name} href={link.href}
                  onClick={(e) => { e.preventDefault(); handleAnchorClick(link.href.replace("/#", "#")); }}
                  className="text-md text-black hover:text-foreground transition-colors">
                  {link.name}
                </a>
              ) : (
                <Link key={link.name} href={link.isAnchor ? "/#features" : (link.href || "#")}>
                  <span className="text-md text-black hover:text-foreground transition-colors cursor-pointer">
                    {link.name}
                  </span>
                </Link>
              );
            })}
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
              {navLinks.map((link) => {
                if (link.isDropdown) {
                  return (
                    <div key={link.name} className="flex flex-col">
                      <button
                        onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                        className="flex items-center gap-1 text-sm md:text-md text-muted-foreground hover:text-foreground transition-colors px-2 py-2 text-left"
                      >
                        {link.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {servicesDropdownOpen && (
                        <div className="flex flex-col pl-4 gap-1">
                          {link.items?.map((item) => (
                            <Link key={item.name} href={item.href}>
                              <span 
                                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-2 block cursor-pointer"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {item.icon && <item.icon className="w-4 h-4" />}
                                {item.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                
                return link.isAnchor && location === "/" ? (
                  <a key={link.name} href={link.href}
                    onClick={(e) => { e.preventDefault(); handleAnchorClick(link.href.replace("/#", "#")); }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-2">
                    {link.name}
                  </a>
                ) : (
                  <Link key={link.name} href={link.isAnchor ? "/#features" : (link.href || "#")}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-2 block cursor-pointer"
                      onClick={() => setMobileMenuOpen(false)}>
                      {link.name}
                    </span>
                  </Link>
                );
              })}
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
