import { useEffect, useState, useCallback } from "react";
import { List } from "lucide-react";

interface Heading {
  id: string;
  text: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(true);

  const handleClick = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 96;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const h2Elements = Array.from(document.querySelectorAll("h2"));
    const items: Heading[] = [];

    h2Elements.forEach((el) => {
      const text = (el.textContent || "").trim();
      if (!text) return;
      if (!el.id) {
        el.id = slugify(text) || `heading-${items.length}`;
      }
      items.push({ id: el.id, text });
    });

    setHeadings(items);
    if (items.length > 0) setActiveId(items[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: 0 }
    );

    h2Elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (headings.length < 2) return null;

  return (
    <nav
      className="hidden 2xl:block fixed z-40"
      style={{
        top: "6rem",
        right: "max(1rem, calc((100vw - 56rem) / 2 - 17rem))",
        width: "15rem",
        maxHeight: "calc(100vh - 8rem)",
      }}
    >
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg overflow-hidden">
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="flex items-center gap-2 w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          <List className="w-4 h-4 text-primary flex-shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Table of Contents
          </span>
          <span className="ml-auto text-slate-400 text-xs">{isOpen ? "▲" : "▼"}</span>
        </button>

        {isOpen && (
          <ul className="overflow-y-auto max-h-[calc(100vh-14rem)] px-3 pb-3 space-y-0.5">
            {headings.map((heading) => (
              <li key={heading.id}>
                <button
                  onClick={() => handleClick(heading.id)}
                  className={`w-full text-left text-sm py-1.5 px-2 rounded-lg transition-all duration-150 leading-snug ${
                    activeId === heading.id
                      ? "text-primary bg-primary/10 font-semibold"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {activeId === heading.id && (
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-1.5 mb-0.5 align-middle" />
                  )}
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
