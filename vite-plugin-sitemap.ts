import type { Plugin } from "vite";
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { routes, SITE_URL, type RouteConfig } from "./src/config/routes";

function buildSitemapXml(): string {
  const now = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const urlEntries = routes
    .map((r: RouteConfig) => {
      const priority   = (r.priority   ?? 0.5).toFixed(1);
      const changefreq = r.changefreq  ?? "monthly";
      return [
        "  <url>",
        `    <loc>${SITE_URL}${r.path}</loc>`,
        `    <lastmod>${now}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    "</urlset>",
    "",
  ].join("\n");
}

export function sitemapPlugin(): Plugin {
  return {
    name: "vite-plugin-sitemap",

    // Write to public/ so the dev server serves it at /sitemap.xml
    buildStart() {
      const xml = buildSitemapXml();
      writeFileSync(join(__dirname, "public", "sitemap.xml"), xml, "utf-8");
      console.log(`[sitemap] Generated ${routes.length} URLs → public/sitemap.xml`);
    },

    // After production build, also write into dist/ to guarantee freshness
    closeBundle() {
      try {
        const distDir = join(__dirname, "dist");
        mkdirSync(distDir, { recursive: true });
        const xml = buildSitemapXml();
        writeFileSync(join(distDir, "sitemap.xml"), xml, "utf-8");
        console.log(`[sitemap] Copied ${routes.length} URLs → dist/sitemap.xml`);
      } catch {
        // dist may not exist in non-build runs — safe to ignore
      }
    },
  };
}
