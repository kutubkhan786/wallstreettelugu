import { useState } from "react";
import { videos } from "../data/videos";
import { YoutubeIcon } from "./BrandIcons";
import { Button } from "./Button";

const previewCount = 3;

export function VideoLibrary() {
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(null);
  const visible = expanded ? videos : videos.slice(0, previewCount);

  if (videos.length === 0) return null;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl text-white">Channel videos</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {videos.length} sessions, lessons, and market notes from the YouTube channel.
          </p>
        </div>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((video) => (
          <li key={video.id} className="border border-white/10 bg-ink">
            {playing === video.id ? (
              <div className="aspect-video">
                <iframe
                  title={video.title}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(video.id)}
                className="group relative block w-full"
                aria-label={`Play ${video.title}`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/40">
                  <span className="grid h-12 w-12 place-items-center bg-gold text-ink">
                    <YoutubeIcon className="h-5 w-5" />
                  </span>
                </span>
              </button>
            )}
            <div className="px-4 py-4">
              <p className="text-sm leading-relaxed text-white">{video.title}</p>
              {video.published && <p className="mt-2 text-xs text-muted">{video.published}</p>}
            </div>
          </li>
        ))}
      </ul>
      {videos.length > previewCount && (
        <Button
          variant="ghost"
          className="mt-6"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Show less" : "Show more"}
        </Button>
      )}
    </div>
  );
}
