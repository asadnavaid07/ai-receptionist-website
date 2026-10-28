import { useEffect, useRef } from "react";

/** Region → site key on the new API ("" = US main blog). */
const SITE_KEYS = {
  "": "ae6166d248b6577244",
  au: "71a72fb9329bd15c3a",
  ca: "9a6581b4c82087294b",
  nz: "ad324174d681bfdd5f",
  uk: "129fc8d040e7cfab36",
} as const;

/** Flip to https://app.callacy.com at final cutover. */
const API_ORIGIN = "https://app.callacy.com";

export default function BlogEmbedTest() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `${API_ORIGIN}/api/seo/v1/embed.js`;
    script.dataset.site = SITE_KEYS.au;
    wrap.current?.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div ref={wrap}>
        <div id="seo-blog" />
      </div>
    </main>
  );
}
