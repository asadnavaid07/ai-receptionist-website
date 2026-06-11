import { SiOpenai, SiClaude, SiPerplexity, SiGooglegemini } from "react-icons/si";

interface ExploreAISummaryProps {
  /** Canonical URL of the article to summarise. */
  url: string;
  /** Article title, used in the prompt. */
  title: string;
}

// "Explore AI Summary" — opens the current article in popular AI assistants with
// a pre-filled prompt to summarise it. Reusable across blog posts.
export default function ExploreAISummary({ url, title }: ExploreAISummaryProps) {
  const prompt = `Summarise this article and give me the key takeaways: "${title}" ${url}`;
  const q = encodeURIComponent(prompt);

  const tools = [
    { name: "ChatGPT", Icon: SiOpenai, href: `https://chatgpt.com/?q=${q}`, color: "#10a37f" },
    { name: "Perplexity", Icon: SiPerplexity, href: `https://www.perplexity.ai/search?q=${q}`, color: "#20808d" },
    { name: "Claude", Icon: SiClaude, href: `https://claude.ai/new?q=${q}`, color: "#d97757" },
    { name: "Gemini", Icon: SiGooglegemini, href: `https://gemini.google.com/app?q=${q}`, color: "#4285f4" },
  ];

  return (
    <div className="not-prose my-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-5 sm:p-6">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Explore AI Summary</h2>

      <div className="flex flex-wrap items-center gap-3">
        {tools.map(({ name, Icon, href, color }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Summarise with ${name}`}
            title={`Summarise with ${name}`}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-white/20"
          >
            <Icon
              className="h-5 w-5 text-slate-600 dark:text-white/70 transition-colors group-hover:[color:var(--ai-color)]"
              style={{ ["--ai-color" as string]: color }}
            />
          </a>
        ))}
      </div>
    </div>
  );
}
