import { useEffect, useState } from "react";
import { BlogShare, BlogTrialCTA } from "./BlogSidebarPromo";

type TocItem = { id: string; label: string };

export default function BlogArticleSidebar({ items, url, title }: { items: TocItem[]; url: string; title: string }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActiveId(visible.target.id);
    }, { rootMargin: "-80px 0px -60% 0px", threshold: 0 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [items]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <aside
      className=" w-72 flex-shrink-0 self-start lg:block"
      style={{
        position: "sticky",
        top: 96,
        alignSelf: "flex-start",
      }}
    >
      <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-4 border-b border-gray-200 pb-3 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:border-white/10 dark:text-gray-400">Table of Contents</div>
        <ol className="flex max-h-[190px] flex-col gap-0.5 overflow-y-auto overscroll-contain scroll-smooth pr-1">
          {items.map(({ id, label }, index) => (
            <li key={id}>
              <button onClick={() => scrollTo(id)} className={`flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-red-500/5 ${activeId === id ? "bg-red-500/10" : ""}`}>
                <span className={`mt-0.5 text-[10px] tabular-nums ${activeId === id ? "text-red-600 dark:text-red-400" : "text-gray-400 dark:text-gray-600"}`}>{String(index + 1).padStart(2, "0")}</span>
                <span className={`text-[12.5px] leading-snug ${activeId === id ? "font-semibold text-black dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>{label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <BlogTrialCTA />
      <BlogShare url={url} title={title} />
    </aside>
  );
}
