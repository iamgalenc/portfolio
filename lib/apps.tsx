import type { AppId } from "./data";
import AboutApp from "@/components/apps/AboutApp";
import ProjectsApp from "@/components/apps/ProjectsApp";
import ExperienceApp from "@/components/apps/ExperienceApp";
import SkillsApp from "@/components/apps/SkillsApp";
import ContactApp from "@/components/apps/ContactApp";
import TerminalApp from "@/components/apps/TerminalApp";
import FilesApp from "@/components/apps/FilesApp";
import SystemMonitorApp from "@/components/apps/SystemMonitorApp";
import SettingsApp from "@/components/apps/SettingsApp";
import HomeApp from "@/components/apps/HomeApp";
import WelcomeApp from "@/components/apps/WelcomeApp";
import VideosApp from "@/components/apps/VideosApp";

export const appComponents: Record<AppId, React.ComponentType> = {
  welcome: WelcomeApp,
  home: HomeApp,
  about: AboutApp,
  projects: ProjectsApp,
  videos: VideosApp,
  experience: ExperienceApp,
  skills: SkillsApp,
  contact: ContactApp,
  terminal: TerminalApp,
  files: FilesApp,
  monitor: SystemMonitorApp,
  settings: SettingsApp,
};