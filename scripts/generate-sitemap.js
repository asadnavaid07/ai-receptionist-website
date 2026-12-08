import { SitemapStream, streamToPromise } from "sitemap";
import { createWriteStream, readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const hostname = "https://callacy.com";

const staticRoutes = [
  "/",
  "/about",
  "/contact",
  "/pricing",
  "/industries",
  "/blog",
  "/case-studies",
  "/case-studies/brown-bear-callacy",
  "/privacy-policy",
  "/terms",
  "/zoom-integration",
  "/cookies",
  "/alternative/nexa",
  "/alternative/answerconnect",
  "/alternative/dialzara",
  "/alternative/avoca",
  "/alternative/answerforce",
  "/alternative/goodcall",
  "/alternative/my-ai-front-desk",
  "/alternative/phonely",
  "/alternative/rosie-ai",
  "/alternative/synthflow-ai",
  "/alternative/upfirst",
  "/alternative/callbird-ai",

];

function getBlogRoutes() {
  const blogPath = path.join(__dirname, "../src/pages/blog");
  try {
    const files = readdirSync(blogPath);

    return files
      .filter((file) => file.endsWith(".tsx") && file !== "blogname.tsx")
      .map((file) => {
        const slug = file.replace(".tsx", "");
        return `/blog/${slug}`;
      });
  } catch {
    return [];
  }
}

function getComparisonRoutes() {
  const comparisonPath = path.join(__dirname, "../src/pages/comparisonblogs");
  try {
    return readdirSync(comparisonPath)
      .filter((file) => file.startsWith("callacy-vs-") && file.endsWith(".tsx"))
      .map((file) => `/comparison/${file.replace(".tsx", "")}`);
  } catch {
    return [];
  }
}

async function generateSitemap() {
  const sitemap = new SitemapStream({ hostname });
  const writeStream = createWriteStream("./public/sitemap.xml");

  sitemap.pipe(writeStream);

  const allRoutes = [...staticRoutes, ...getBlogRoutes(), ...getComparisonRoutes()];

  allRoutes.forEach((route) => {
    sitemap.write({
      url: route,
      changefreq:
        route.startsWith("/blog/") || route.startsWith("/comparison/")
          ? "monthly"
          : "weekly",
      priority:
        route === "/"
          ? 1.0
          : route.startsWith("/industries/")
          ? 0.85
          : 0.8,
      lastmod: new Date().toISOString(),
    });
  });

  sitemap.end();
  await streamToPromise(sitemap);

  console.log("Sitemap generated");
}

generateSitemap();
