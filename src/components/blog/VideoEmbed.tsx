import { useState } from "react";

/**
 * YouTube facade for article bodies.
 *
 * Shows the thumbnail first and only mounts the iframe once the reader clicks,
 * so YouTube's scripts don't load on every page view. Playback goes through
 * youtube-nocookie.com, and the caption carries a plain link out to YouTube.
 */
export default function VideoEmbed({
  videoId,
  title,
  className = "",
}: {
  videoId: string;
  /** Used as the iframe title for screen readers. */
  title: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-neutral-950">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer border-0 p-0"
            aria-label={`Play video: ${title}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary shadow-2xl transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[13px] text-muted-foreground">
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
        >
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  );
}
