import { useEffect } from "react";

/** Dev-only test: renders the Callacy SEO embed for the AU project. */
export default function BlogEmbedTest() {
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://a69ecfb0-c65e-4060-9e55-00b15facc488-00-1deg0b4zhi9hj.picard.replit.dev/api/seo/v1/embed.js";
    s.async = true;
    s.setAttribute("data-site", "9136eed7a500a48de4");
    document.body.appendChild(s);
    return () => { s.remove(); };
  }, []);
  return <div id="seo-blog" style={{ maxWidth: 1100, margin: "0 auto", padding: "7rem 1rem 4rem" }} />;
}
