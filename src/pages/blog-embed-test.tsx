import { useEffect, useRef } from "react";

/** Region → site key (matches the new API; "" = US main blog). */
const SITE_KEYS = {
  "": "0a44c779b07f605f95",
  au: "9136eed7a500a48de4",
  ca: "895baa18f2f44b30eb",
  nz: "7291457f459b6b82af",
  uk: "44ffb7cda318f2ab0b",
} as const;
export type BlogRegion = keyof typeof SITE_KEYS;

/** Flip to https://app.callacy.com at cutover (works today while the dev server runs). */
const API_ORIGIN = "https://a69ecfb0-c65e-4060-9e55-00b15facc488-00-1deg0b4zhi9hj.picard.replit.dev";

export function BlogEmbed({ region }: { region: BlogRegion }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `${API_ORIGIN}/api/seo/v1/embed.js`;
    script.dataset.site = SITE_KEYS[region];
    wrap.current?.appendChild(script);
    return () => script.remove();
  }, [region]);

  return (
    <div ref={wrap}>
      <div id="seo-blog" />
    </div>
  );
}
