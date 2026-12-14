"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, FolderOpen, HardDrive } from "lucide-react";
import { projects, projectTiers, type ProjectTier } from "@/lib/data";
import "./projects.css";
import { ProjectArt } from "./ViewerApp";

const filters = [
  { id: "all", label: "All files" },
  ...projectTiers,
] as const;

export default function ProjectsApp({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState<ProjectTier | "all">("all");
  const visible = filter === "all" ? projects : projects.filter(project => project.tier === filter);

  if (!standalone) {
    return (
      <div className="desk-work pane">
        <header>
          <h2>Work.</h2>
          <Link href="/projects" title="Open project directory">({projects.length} projects)</Link>
        </header>
        <p>Selected work in data science, machine learning and software.</p>
        <nav aria-label="Filter projects" className="work-tabs">
          {filters.map(({ id }, index) => (
            <button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id}>
              {["All", "Selected", "Lab", "Archive"][index]} {id === "all" ? projects.length : projects.filter(project => project.tier === id).length}
            </button>
          ))}
        </nav>
        <ul className="work-items" key={filter} tabIndex={0} aria-label="Projects">
          {visible.map(project => (
            <li key={project.id}>
              <Link href={`/projects/${project.id}`} title={project.oneLiner}>
                <ProjectArt index={projects.indexOf(project)} />
                <span className="work-description">
                  <small>{project.year}</small>
                  <strong>{project.name}</strong>
                  <small>{project.stack.slice(0, 2).join(" / ")}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="project-browser browser-page">
      <div className="file-location">
        <HardDrive size={15} aria-hidden="true" />
        <span>/home/galen/projects</span>
      </div>
      <header className="file-heading">
        <h1>Projects<span className="file-cursor" aria-hidden="true" /></h1>
      </header>
      <div className="catalog-window">
        <div className="catalog-title"><FolderOpen size={16} /> File directory</div>
        <div className="catalog-filters" role="group" aria-label="Filter projects">
          {filters.map(({ id, label }) => (
            <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
        <ul className="file-list">
          {visible.map(project => (
            <li key={project.id}>
              <Link href={`/projects/${project.id}`} className="file-row">
                <FileText size={20} aria-hidden="true" />
                <span className="file-description">
                  <strong>{project.name}</strong>
                  <span>{project.oneLiner}</span>
                </span>
                <span className="file-kind">{project.kind}</span>
                <span className="file-year">{project.year}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="catalog-status" role="status">{visible.length} of {projects.length} projects</div>
      </div>
    </div>
  );
}
