"use client";

import { useState } from "react";
import Link from "next/link";
import { counts, projects, projectTiers, type ProjectTier } from "@/lib/data";

type Filter = ProjectTier | "all";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "selected", label: "Selected" },
  { id: "lab", label: "Laboratory" },
  { id: "archive", label: "Archive" },
];

export default function ProjectsApp() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.tier === filter);

  return (
    <div className="p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="kicker">Projects</p>
          <h1 className="display-lg mt-2">{counts.projects} things, mostly finished.</h1>
        </div>
        <Link href="/portfolio#work" className="btn-ghost shrink-0 text-[12px]">
          Read on the site ↗
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
            className={`chip ${filter === item.id ? "chip-on" : ""}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {filter === "all"
          ? projectTiers.map((tier) => (
              <section key={tier.id} className="mt-4 first:mt-0">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] pb-1.5">
                  <h2 className="kicker">{tier.label}</h2>
                  <span className="meta text-[10px]">
                    {
                      projects.filter((p) => p.tier === tier.id).length
                    }
                  </span>
                </div>
                <ul>
                  {projects
                    .filter((p) => p.tier === tier.id)
                    .map((project) => (
                      <li key={project.id}>
                        <ProjectRow project={project} />
                      </li>
                    ))}
                </ul>
              </section>
            ))
          : (
            <ul>
              {visible.map((project) => (
                <li key={project.id}>
                  <ProjectRow project={project} />
                </li>
              ))}
            </ul>
          )}
      </div>
    </div>
  );
}

function ProjectRow({ project }: { project: (typeof projects)[number] }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] py-3 transition-colors hover:bg-[var(--os-surface-2)]"
    >
      <span className="min-w-0">
        <span className="flex items-baseline gap-2">
          <span className="truncate text-[13px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
            {project.name}
          </span>
          {project.status ? (
            <span className="meta shrink-0 text-[9px] text-[var(--os-accent)]">
              {project.status}
            </span>
          ) : null}
        </span>
        <span className="body-copy mt-0.5 block truncate text-[11.5px]">
          {project.oneLiner}
        </span>
      </span>
      <span className="shrink-0 text-right">
        <span className="meta block">{project.year}</span>
        <span className="meta block text-[10px] text-[var(--os-faint)]">
          {project.kind}
        </span>
      </span>
    </Link>
  );
}
