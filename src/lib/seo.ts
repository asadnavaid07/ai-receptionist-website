import { useEffect } from "react";

/** Service-schema details for an industry page, including its ratings. */
export type PageService = {
  /** Industry name, e.g. "Vet". */
  name: string;
  ratingValue: string;
  reviewCount: string;
};

export function useSEO({
  title,
  description,
  canonical,
  service,
}: {
  title: string;
  description: string;
  canonical: string;
  /** When present, emits a Service JSON-LD block carrying an aggregateRating. */
  service?: PageService;
}) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, isProp = false) => {
      let el = document.querySelector(
        isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(isProp ? "property" : "name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", canonical, true);
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    let link = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);
  }, [title, description, canonical]);

  useEffect(() => {
    const existing = document.getElementById("service-schema");
    if (existing) existing.remove();
    if (!service) return;

    const script = document.createElement("script");
    script.id = "service-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description,
      image: "https://callacy.com/logo.webp",
      provider: {
        "@type": "Organization",
        name: "Callacy",
        url: "https://callacy.com",
        logo: "https://callacy.com/logo.png",
      },
      areaServed: "United States",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: service.ratingValue,
        reviewCount: service.reviewCount,
        bestRating: "5",
        worstRating: "1",
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    });
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById("service-schema");
      if (el) el.remove();
    };
  }, [description, canonical, service?.name, service?.ratingValue, service?.reviewCount]);
}
