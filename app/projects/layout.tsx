import type { ReactNode } from "react";
import SiteShell from "@/components/site/SiteShell";
import "@/components/apps/projects.css";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return <SiteShell page="Projects">{children}</SiteShell>;
}
