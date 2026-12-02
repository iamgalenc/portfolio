"use client";

import { useState } from "react";
import { counts, videoCategories, videoWorks } from "@/lib/data";

const SHOW_LIMIT = 12;

export default function VideosApp() {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const filtered =
    category === "All"
      ? videoWorks
      : videoWorks.filter((video) => video.category === category);

  const visible = expanded ? filtered : filtered.slice(0, SHOW_LIMIT);

  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">Moving image</p>
      <h1 className="display-lg mt-2">
        {counts.videos} credits, mostly short deadlines.
      </h1>
      <p className="body-copy mt-2 max-w-[50ch]">
        Aftermovies, teasers, short films and social content. Links open the
        original upload or the client folder.
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {videoCategories.map((item) => (
          <button
            key={item}
            onClick={() => {
              setCategory(item);
              setExpanded(false);
            }}
            aria-pressed={category === item}
            className={`chip ${category === item ? "chip-on" : ""}`}
          >
            {item}
          </button>
        ))}
      </div>

      <ul className="mt-4">
        {visible.map((video) => {
          const content = (
            <>
              <span className="min-w-0">
                <span className="block truncate text-[12.5px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                  {video.title}
                </span>
                <span className="meta block truncate text-[10.5px]">
                  {video.client} · {video.role}
                </span>
              </span>
              <span className="meta shrink-0">{video.year}</span>
            </>
          );

          return (
            <li key={video.id}>
              {video.link ? (
                <a
                  href={video.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] py-2.5 transition-colors hover:bg-[var(--os-surface-2)]"
                >
                  {content}
                </a>
              ) : (
                <div className="group flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] py-2.5">
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {filtered.length > SHOW_LIMIT ? (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="btn-quiet mt-4 hover:text-[var(--os-text)]"
        >
          {expanded
            ? "Show fewer"
            : `Show all ${filtered.length} in this category`}
        </button>
      ) : null}

      <p className="meta mt-5 text-[var(--os-faint)]">
        Client work from 2021 to now. Several assets were delivered privately, so
        there is no public link for those.
      </p>
    </div>
  );
}
