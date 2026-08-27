"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  Database,
  Cpu,
  Code2,
  Terminal,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

export default function ProjectsApp() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [viewMode, setViewMode] = useState<"spec" | "json">("spec");

  const categories = ["ALL", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects =
    categoryFilter === "ALL"
      ? projects
      : projects.filter((p) => p.category === categoryFilter);

  if (selected) {
    return (
      <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto font-mono text-xs">
        {/* Navigation & Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--os-border)] pb-4">
          <button
            onClick={() => {
              soundFX.playClick(0.9);
              setSelected(null);
            }}
            className="os-btn-ghost flex items-center gap-1.5"
          >
            <ArrowLeft size={13} /> [ESC] BACK_TO_PROJECTS
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundFX.playClick();
                setViewMode("spec");
              }}
              className={viewMode === "spec" ? "os-chip-on" : "os-chip"}
            >
              ENGINEERING_SPEC
            </button>
            <button
              onClick={() => {
                soundFX.playClick();
                setViewMode("json");
              }}
              className={viewMode === "json" ? "os-chip-on" : "os-chip"}
            >
              RAW_JSON_VIEW
            </button>
          </div>
        </div>

        {viewMode === "json" ? (
          /* Raw JSON Inspector Mode */
          <div className="os-panel p-5 bg-[var(--os-bg)] text-[var(--os-text)]">
            <div className="flex items-center justify-between border-b border-[var(--os-border)] pb-2 mb-3">
              <span className="os-kicker">DATA_BLOB // {selected.id}.json</span>
              <span className="os-badge-stamp">SCHEMA: PROJECT_V2</span>
            </div>
            <pre className="text-xs leading-relaxed overflow-x-auto text-[var(--os-accent)] p-2">
              {JSON.stringify(selected, null, 2)}
            </pre>
          </div>
        ) : (
          /* Full Engineering Specification Mode */
          <div className="space-y-6">
            {/* Header Box */}
            <div className="os-panel p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="os-badge-stamp">CATEGORY // {selected.category}</span>
                <span className="os-badge-stamp">ID // {selected.id}</span>
              </div>

              <h1 className="os-title-xl text-[var(--os-text)]">
                {selected.name}
              </h1>

              <hr className="os-rule" />

              <p className="os-body-lg text-[var(--os-body)]">
                {selected.description}
              </p>
            </div>

            {/* Architecture / Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="os-panel p-5 space-y-2">
                <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
                  <Terminal size={15} className="text-[var(--os-accent)]" />
                  <h2 className="os-title text-base">Problem Statement</h2>
                </div>
                <p className="os-body">{selected.problem}</p>
              </div>

              <div className="os-panel p-5 space-y-2">
                <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
                  <Code2 size={15} className="text-[var(--os-accent)]" />
                  <h2 className="os-title text-base">Engineering Solution</h2>
                </div>
                <p className="os-body">{selected.solution}</p>
              </div>
            </div>

            {/* Results Box */}
            <div className="os-panel p-5 space-y-2">
              <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
                <Cpu size={15} className="text-[var(--os-accent)]" />
                <h2 className="os-title text-base">Benchmark Results &amp; Outcome</h2>
              </div>
              <p className="os-body">{selected.result}</p>
            </div>

            {/* Tech Stack Chips */}
            <div className="os-panel p-5 space-y-3">
              <span className="os-kicker">TECH_STACK &amp; RUNTIMES</span>
              <div className="flex flex-wrap gap-2">
                {selected.technology.map((tech) => (
                  <span key={tech} className="os-chip-on">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Repository & Demo Launch Buttons */}
            <div className="pt-2 flex flex-wrap gap-3">
              {selected.source && (
                <a
                  href={selected.source.startsWith("http") ? selected.source : `https://${selected.source}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick(1.3)}
                  className="os-btn w-full sm:w-auto text-center"
                >
                  <ExternalLink size={14} /> {selected.sourceLabel || "LAUNCH GITHUB REPOSITORY"} // {selected.source}
                </a>
              )}
              {selected.demo && (
                <a
                  href={selected.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick(1.3)}
                  className="os-btn w-full sm:w-auto text-center"
                >
                  <ExternalLink size={14} /> {selected.demoLabel || "OPEN LIVE DEMO"}
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto">
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b-2 border-[var(--os-border)] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="os-badge-stamp">ENGINEERING_WORKSPACE</span>
            <span className="os-badge-stamp">REPOS: {projects.length}</span>
          </div>
          <h2 className="os-title-lg flex items-center gap-2 mt-1">
            <Database size={20} className="text-[var(--os-accent)]" />
            Data Science &amp; Software Architecture
          </h2>
          <p className="os-lead text-xs sm:text-sm text-[var(--os-muted)] mt-1">
            Machine learning models, web scrapers, hardware telemetry, and validation pipelines.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundFX.playClick();
                setCategoryFilter(cat);
              }}
              className={
                categoryFilter === cat
                  ? "os-chip-on uppercase"
                  : "os-chip uppercase"
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProjects.map((p, index) => (
          <button
            key={p.id}
            onClick={() => {
              soundFX.playClick(1.1);
              setSelected(p);
            }}
            className="os-panel group flex flex-col items-start gap-3 p-5 text-left transition-all hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] cursor-pointer"
          >
            <div className="flex w-full items-center justify-between border-b border-[var(--os-border)] pb-2">
              <span className="os-kicker text-[10px] text-[var(--os-accent)]">
                {p.category}
              </span>
              <span className="font-mono text-xs font-bold text-[var(--os-muted)] group-hover:text-[var(--os-text)]">
                [REF_0{index + 1}]
              </span>
            </div>

            <div className="space-y-2 flex-1">
              <h3 className="os-title group-hover:text-[var(--os-accent)] transition-colors">
                {p.name}
              </h3>
              <p className="os-body-sm line-clamp-2 text-[var(--os-body)]">
                {p.description}
              </p>
            </div>

            {/* Tech Stack Strip */}
            <div className="mt-auto flex flex-wrap gap-1.5 pt-3 border-t border-[var(--os-border)] w-full">
              {p.technology.map((t) => (
                <span key={t} className="os-chip text-[10px] py-0.5 px-1.5">
                  {t}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}