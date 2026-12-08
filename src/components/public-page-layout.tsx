import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import { useEffect } from "react";
import { APP_LOGIN, APP_SIGNUP } from "@/lib/api";
import PublicHeader from "./layout/public-header";
import PublicFooter from "./layout/public-footer";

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

    const pageUrl = new URL(window.location.href);
    pageUrl.searchParams.delete("ref");
    pageUrl.searchParams.delete("_callacy_ref_handoff");

    setMeta("description", description);
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:url", pageUrl.href, true);
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.setAttribute("rel", "canonical"); document.head.appendChild(canonical); }
    canonical.setAttribute("href", pageUrl.href);
  }, [title, description]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:bg-none dark:bg-black text-foreground">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />
      </div>

       <PublicHeader  />

      {/* Header is fixed at h-20 (80px) — this offset must match it or content slides underneath. */}
      <main className="pt-20">
        {children}
      </main>

       <PublicFooter/>
    </div>
  );
}
