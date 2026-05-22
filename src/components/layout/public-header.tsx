import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Stethoscope,
  Building2,
  Landmark,
  Scale,
  GraduationCap,
  ShoppingCart,
  Plane,
  Car,
  Users,
  Globe,
  Wrench,
  Shield,
  Smile,
  Zap,
  Home,
  Lock,
  Wind,
  Droplets,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

import { LucideIcon } from "lucide-react";

const APP_BASE = "https://app.callacy.com";

/* ================= TYPES ================= */

type NavItem = {
  name: string;
  href: string;
  icon?: LucideIcon;
};

type NavLink = {
  name: string;
  isDropdown?: boolean;
  isAnchor?: boolean;
  href?: string;
  items?: NavItem[];
};

/* ================= COMPONENT ================= */

const globalIndustries: NavItem[] = [
  { name: "Healthcare", href: "/au/industries/healthcare", icon: Stethoscope },
  { name: "Real Estate", href: "/au/industries/real-estate", icon: Building2 },
  { name: "Financial Services", href: "/au/industries/financial-services", icon: Landmark },
  { name: "Legal", href: "/au/industry/legal", icon: Scale },
  { name: "Education", href: "/au/industry/education", icon: GraduationCap },
  { name: "E-commerce & Retail", href: "/au/industry/e-commerce", icon: ShoppingCart },
  { name: "Hospitality & Travel", href: "/au/industry/hospitality-travel", icon: Plane },
  { name: "Home Services", href: "/au/industry/home-services", icon: Wrench },
  { name: "Automotive", href: "/au/industry/automotive", icon: Car },
  { name: "Recruitment & HR", href: "/au/industry/recruitment-hr", icon: Users },
  { name: "Government", href: "/au/industry/government-services", icon: Globe },
  { name: "Security", href: "/au/industry/security", icon: Shield },
];

const usIndustries: NavItem[] = [
  { name: "Healthcare", href: "/industries/healthcare", icon: Stethoscope },
  { name: "Dental", href: "/industry/dental", icon: Smile },
  { name: "Law Firm", href: "/industries/law-firm", icon: Scale },
  { name: "Real Estate", href: "/industries/real-estate", icon: Building2 },
  { name: "HVAC", href: "/industries/hvac", icon: Wind },
  { name: "Plumbing", href: "/industries/plumbing", icon: Droplets },
  { name: "Education", href: "/industries/education", icon: GraduationCap },
  { name: "Electricians", href: "/industries/electrician", icon: Zap },
  { name: "Roofing", href: "/industry/roofing", icon: Home },
  { name: "Locksmith", href: "/industries/locksmith", icon: Lock },
  { name: "Automotive Repair", href: "/industries/automotive", icon: Car },
  { name: "Insurance", href: "/industry/insurance", icon: Shield },
  { name: "Salons & Spa", href: "/industries/salon-and-spa", icon: Sparkles },
  { name: "Restaurants", href: "/industries/resturant", icon: UtensilsCrossed },
];
const solutions: NavItem[]=[
   
        { name: "Ai phone answering", href: "/au/solutions/ai-phone-answering" },
        { name: "Ai Outbound calling", href: "/au/solutions/ai-outbound-calling" },
        { name: "Ai Appointment booking", href: "/au/solutions/ai-appointment-booking" },
        { name: "Ai lead qualification", href: "/au/solutions/ai-lead-qualification" },
        { name: "Ai customer support", href: "/au/solutions/ai-customer-support" },
        { name: "Ai workflow automation", href: "/au/solutions/ai-workflow-automation" },
        { name: "Ai crm platform", href: "/au/solutions/ai-crm-platform" },
        { name: "Ai call center", href: "/au/solutions/ai-call-center" },
        { name: "Ai Custom agents", href: "/au/solutions/ai-custom-agents" },
        { name: "Ai communication platform", href: "/au/solutions/ai-communication-platform" }
      
    
]
const usSolutions:NavItem[]=[

        { name: "Ai phone answering", href: "/solutions/ai-phone-answering" },
        { name: "Ai Outbound calling", href: "/solutions/ai-outbound-calling" },
        { name: "Ai Appointment booking", href: "/solutions/ai-appointment-booking" },
        { name: "Ai lead qualification", href: "/solutions/ai-lead-qualification" },
        { name: "Ai customer support", href: "/solutions/ai-customer-support" },
        { name: "Ai workflow automation", href: "/solutions/ai-workflow-automation" },
        { name: "Ai crm platform", href: "/solutions/ai-crm-platform" },
        { name: "Ai call center", href: "/solutions/ai-call-center" },
        { name: "Ai Custom agents", href: "/solutions/ai-custom-agents" },
        { name: "Ai communication platform", href: "/solutions/ai-communication-platform" },

]
export default function PublicHeader({
  countryconfig,
}: {
  countryconfig?: any;
}){
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [location] = useLocation();
 
  const isUS = location === "/au" || "/AU"|| location.startsWith("/au") || location.startsWith("/AU");
  const industries = !isUS ? usIndustries : globalIndustries;
  const solutionsList = !isUS ? usSolutions : solutions;
  const navLinks: NavLink[] = [
    {
      name: "Solutions",
      isDropdown: true,
      items: solutionsList,
    },
    {
      name: "Industries",
      isDropdown: true,
      items: industries,
    },
    { name: "About Us", href: !isUS ? "/about" : "/au/about" },
    { name: "Pricing", href: !isUS ? "/pricing/" : "/au/pricing" },
    { name: "Docs", href: !isUS ? "/docs" : "/au/docs" },
    { name: "Blog", href: !isUS ? "/blog" : "/au/blog" },
    { name: "Contact Us", href: !isUS ? "/contact-us" : "/au/contact" },
  ];

  const handleAnchorClick = (href: string) => {
    if (!href) return;

    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }

    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border/50">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <Link href={!isUS ? "/" : "/au"}>
            <div className="flex items-center gap-2 cursor-pointer">
              <img src="/logo.webp" className="w-8 h-8" width="32" height="32" />
              <span className="text-xl font-semibold">
                Callacy AI
              </span>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => {
              if (link.isDropdown) {
                const isOpen = openDropdown === link.name;

                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button className="flex items-center gap-1">
                      {link.name}
                      <ChevronDown className={`w-4 h-4 ${isOpen ? "rotate-180" : ""}`} />
                    </button>

                    <div className={`absolute top-full left-0  w-56 bg-white border rounded-lg shadow-lg transition ${
                      isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}>

                      {link.items?.map((item) => (
                        <Link key={item.name} href={item.href}>
                          <span className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer">
                            {item.icon && <item.icon className="w-4 h-4" />}
                            {item.name}
                          </span>
                        </Link>
                      ))}
                      {link.name === "Industries" && (
                        <Link href={countryconfig ? "/industries" : "/industries/au"}>
                          <span className="flex items-center gap-2 px-4 py-2 border-t mt-1 text-primary font-medium hover:bg-primary/5 cursor-pointer">
                            <Globe className="w-4 h-4" />
                            View All Industries →
                          </span>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.isAnchor ? "/#features" : (link.href ?? "#")}
                >
                  <span
                    className="cursor-pointer"
                    onClick={(e) => {
                      if (link.isAnchor && link.href) {
                        e.preventDefault();
                        handleAnchorClick(link.href.replace("/#", "#"));
                      }
                    }}
                  >
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* ACTIONS */}
          <div className="hidden md:flex gap-4">
            <a href={`${APP_BASE}/login`}>
              <Button variant="outline">Sign In</Button>
            </a>
            <a href={`${APP_BASE}/signup`}>
              <button className="relative overflow-hidden rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition hover:bg-primary/90">
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-full w-14"
                  style={{ background: 'rgba(255,255,255,0.35)', clipPath: 'polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)' }}
                  animate={{ x: ['-3.5rem', '700%'] }}
                  transition={{ duration: 3.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.4 }}
                />
                <span className="relative z-10">Get Started</span>
              </button>
            </a>
          </div>

          {/* MOBILE */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">

            {navLinks.map((link) => (
              <div key={link.name}>
                {link.isDropdown ? (
                  <div className="flex flex-col">
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === link.name ? null : link.name)
                      }
                      className="flex items-center justify-between"
                    >
                      {link.name}
                      <ChevronDown />
                    </button>

                    {openDropdown === link.name && (
                      <div className="pl-4">
                        {link.items?.map((item) => (
                          <Link key={item.name} href={item.href}>
                            <span className="flex gap-2 py-2">
                              {item.icon && <item.icon className="w-4 h-4" />}
                              {item.name}
                            </span>
                          </Link>
                        ))}
                        {link.name === "Industries" && (
                          <Link href={isUS ? "/industries/us" : "/industries"}>
                            <span className="flex gap-2 py-2 text-primary font-medium border-t mt-1 pt-2">
                              <Globe className="w-4 h-4" />
                              View All Industries →
                            </span>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href={link.href ?? "#"}>
                    <span>{link.name}</span>
                  </Link>
                )}
              </div>
            ))}

          </div>
        )}

      </div>
    </nav>
  );
}