import type { AppId } from "./data";
import AboutApp from "@/components/apps/AboutApp";
import ProjectsApp from "@/components/apps/ProjectsApp";
import ExperienceApp from "@/components/apps/ExperienceApp";
import SkillsApp from "@/components/apps/SkillsApp";
import ContactApp from "@/components/apps/ContactApp";
import TerminalApp from "@/components/apps/TerminalApp";
import FilesApp from "@/components/apps/FilesApp";
import ViewerApp from "@/components/apps/ViewerApp";
import NotesApp from "@/components/apps/NotesApp";
import SystemMonitorApp from "@/components/apps/SystemMonitorApp";
import SettingsApp from "@/components/apps/SettingsApp";
import HomeApp from "@/components/apps/HomeApp";
import VideosApp from "@/components/apps/VideosApp";

export const appComponents: Record<AppId, React.ComponentType> = {
  home: HomeApp,
  about: AboutApp,
  projects: ProjectsApp,
  videos: VideosApp,
  experience: ExperienceApp,
  skills: SkillsApp,
  contact: ContactApp,
  terminal: TerminalApp,
  files: FilesApp,
  notes: NotesApp,
  viewer: ViewerApp,
  monitor: SystemMonitorApp,
  settings: SettingsApp,
};
