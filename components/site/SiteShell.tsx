"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Copy, FileText, Folder, Square, X } from "@/components/DotIcons";
import TopBar from "@/components/desktop/TopBar";
import Wallpaper from "@/components/desktop/Wallpaper";
import { useOS } from "@/lib/os-context";
import "@/components/desktop/desktop.css";
import "@/components/desktop/workspace.css";
import "./documents.css";

export default function SiteShell({ page, tools, children }: {
  page: "Résumé" | "Reading view" | "Projects";
  tools?: ReactNode;
  children: ReactNode;
}) {
  const { settings } = useOS();
  const path = usePathname();
  const [expanded, setExpanded] = useState(false);
  const project = path.startsWith("/projects/");
  const filename = page === "Résumé" ? "résumé" : page === "Reading view" ? "readme.txt"
    : project ? path.replace("/projects/", "work/") : "work/";
  return (
    <div className={`machine workspace document-desk wallpaper-${settings.wallpaper}`} data-reduced-motion={settings.reducedMotion} data-expanded={expanded}>
      <TopBar page={page} />
      {settings.showWidgets && settings.wallpaper !== "solid" && <Wallpaper />}
      <main id="main" tabIndex={-1} key={path} className="document-surface">
        <div className="document-frame">
          <div className="document-toolbar no-print" onDoubleClick={() => setExpanded(!expanded)}>
            <span>{page === "Projects" && !project ? <Folder /> : <FileText />}<span>{filename}</span></span>
            {tools}
            <button aria-label={expanded ? "Restore size" : "Maximise"} onClick={() => setExpanded(!expanded)}>
              {expanded ? <Copy size={14}/> : <Square size={14}/>}
            </button>
            <Link href={project ? "/projects" : "/"} aria-label={project ? "Close project" : "Return to desktop"}><X /></Link>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
