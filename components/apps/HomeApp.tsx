"use client";

import Link from "next/link";
import { counts, profile, selectedWork } from "@/lib/data";
import { useOS } from "@/lib/os-context";

export default function HomeApp() {
  const { openApp } = useOS();

  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">{profile.year} · {profile.locationShort}</p>

      <h1 className="display-xl mt-3">{profile.displayName}</h1>
      <p className="lede mt-3 max-w-[46ch]">{profile.headline}</p>
      <p className="body-copy mt-3 max-w-[54ch]">{profile.intro}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link href="/portfolio" className="btn-ghost text-[12.5px]">
          Open the full site ↗
        </Link>
        <a href={profile.emailUrl} className="btn-quiet hover:text-[var(--os-text)]">
          {profile.email}
        </a>
      </div>

      <div className="mt-7 flex items-baseline justify-between border-b border-[var(--os-border)] pb-2">
        <h2 className="display-md">Selected work</h2>
        <span className="meta">{counts.selected} projects</span>
      </div>

      <ul>
        {selectedWork.map((project) => (
          <li key={project.id}>
            <Link
              href={`/projects/${project.id}`}
              className="group flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] py-3 transition-colors hover:bg-[var(--os-surface-2)]"
            >
              <span className="min-w-0">
                <span className="block truncate text-[13.5px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                  {project.name}
                </span>
                <span className="meta block truncate text-[10.5px]">
                  {project.kind}
                </span>
              </span>
              <span className="meta shrink-0">{project.year}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex items-baseline justify-between border-b border-[var(--os-border)] pb-2">
        <h2 className="display-md">Currently</h2>
        <span className="meta">{profile.status}</span>
      </div>

      <ul className="grid gap-4 pt-3 sm:grid-cols-3">
        {profile.now.map((item) => (
          <li key={item.label}>
            <p className="kicker">{item.label}</p>
            <p className="mt-1 text-[13px] text-[var(--os-text)]">{item.value}</p>
            <p className="body-copy mt-1 text-[12px]">{item.detail}</p>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--os-border)] pt-3">
        <button
          onClick={() => openApp("projects")}
          className="btn-quiet hover:text-[var(--os-text)]"
        >
          All {counts.projects} projects →
        </button>
        <button
          onClick={() => openApp("videos")}
          className="btn-quiet hover:text-[var(--os-text)]"
        >
          {counts.videos} video credits →
        </button>
        <Link href="/resume" className="btn-quiet hover:text-[var(--os-text)]">
          Résumé ↗
        </Link>
      </div>
    </div>
  );
}
