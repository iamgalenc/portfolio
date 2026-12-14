import type { ReactNode } from "react";
import TopBar from "@/components/desktop/TopBar";
import "@/components/desktop/desktop.css";
import "@/components/apps/projects.css";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="machine projects-workspace">
      <TopBar page="Projects" />
      <main id="main" tabIndex={-1} className="projects-surface">{children}</main>
    </div>
  );
}
