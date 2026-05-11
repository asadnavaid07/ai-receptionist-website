import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Stethoscope, Building2, Landmark, Scale, GraduationCap, ShoppingCart, Plane, Car, Users, Globe, Wrench, Shield } from "lucide-react";

const APP_BASE = "https://app.callacy.com";

export default function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  const navLinks = [
    { name: "Solutions",isDropdown: true,
      items:[
  { name: "Ai phone answering", href: "/solutions/ai-phone-answering" },

  { name: "Ai Outbound calling", href: "/solutions/ai-outbound-calling" },

  { name: "Ai Appointment booking", href: "/solutions/ai-appointment-booking" },

  { name: "Ai lead qualification", href: "/solutions/ai-lead-qualification" },

  { name: "Ai customer support", href: "/solutions/ai-customer-support" },

  { name: "Ai workflow automation", href: "/solutions/ai-workflow-automation" },

  { name: "Ai crm platform", href: "/solutions/ai-crm-platform" },

  { name: "Ai call center", href: "/solutions/ai-call-center" },

  { name: "Ai Custom agents", href: "/solutions/ai-custom-agents" },

  { name: "Ai communication platform", href: "/solutions/ai-communication-platform" }
]
    },
    { 
      name: "Industries", 
      isDropdown: true,
      items: [
        { name: "Healthcare", href: "/services/healthcare-agent", icon: Stethoscope },
        { name: "Real Estate", href: "/services/real-estate-agent", icon: Building2 },
        { name: "Financial Services", href: "/services/financial-services-agent", icon: Landmark },
        { name: "Legal", href: "/services/legal-agent", icon: Scale },
        { name: "Education", href: "/services/education-agent", icon: GraduationCap },
        { name: "E-commerce & Retail", href: "/services/e-commerce-agent", icon: ShoppingCart },
        { name: "Hospitality & Travel", href: "/services/hospitality-travel-agent", icon: Plane },
        { name: "Home Services", href: "/services/home-services-agent", icon: Wrench },
        { name: "Automotive", href: "/services/automotive-agent", icon: Car },
        { name: "Recruitment & HR", href: "/services/recruitment-hr-agent", icon: Users },
        { name: "Government", href: "/services/government-services-agent", icon: Globe },
        { name: "Security", href: "/services/security-agent", icon: Shield },
      ]
    },
    
  
    { name: "Pricing", href: location === "/" ? "#pricing" : "/pricing", isAnchor: true },
    { name: "Docs", href: "/docs", isAnchor: false },
    { name: "Blog", href: "/blog", isAnchor: false },
    { name: "Book Demo", href: "/Book-Demo", isAnchor: false },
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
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
                const isOpen = openDropdown === link.name;
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setOpenDropdown(link.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className="flex items-center gap-1 text-md text-black hover:text-foreground transition-colors"
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`absolute top-full left-0 mt-2 w-52 bg-background border border-border rounded-lg shadow-lg overflow-hidden z-50 transition-all duration-200 ${
                      isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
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
                  const isOpen = openDropdown === link.name;
                  return (
                    <div key={link.name} className="flex flex-col">
                      <button
                        onClick={() => setOpenDropdown(isOpen ? null : link.name)}
                        className="flex items-center gap-1 text-sm md:text-md text-muted-foreground hover:text-foreground transition-colors px-2 py-2 text-left"
                      >
                        {link.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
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
