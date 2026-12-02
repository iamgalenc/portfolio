"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import {
  FolderKanban,
  Mail,
  User,
  Terminal,
  Video,
  Layers,
  Cpu,
  Settings,
  Folder,
  Activity,
  Home as HomeIcon,
} from "lucide-react";
import { useOS } from "@/lib/os-context";
import TopBar from "./TopBar";
import Dock from "./Dock";
import DesktopIcon from "./DesktopIcon";
import DesktopWidgets from "./DesktopWidgets";
import ContextMenu from "./ContextMenu";
import CommandPalette from "./CommandPalette";
import Window from "@/components/window/Window";

export default function Desktop() {
  const { windows, settings } = useOS();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);

  function onContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    setMenu({ x: e.clientX, y: e.clientY });
  }

  return (
    <div
      className={`os-shell select-none wallpaper-${settings.wallpaper || "graphite"}`}
      onContextMenu={onContextMenu}
    >
      <TopBar />

      <main
        id="main"
        tabIndex={-1}
        className="relative min-h-0 flex-1 overflow-hidden"
      >
        {/* Desktop shortcuts — quiet, no badges */}
        <div className="relative z-10 flex w-fit flex-col gap-0.5 p-4 sm:p-6">
          <DesktopIcon app="home" label="Home" icon={<HomeIcon size={17} />} />
          <DesktopIcon
            app="projects"
            label="Projects"
            icon={<FolderKanban size={17} />}
          />
          <DesktopIcon app="videos" label="Moving image" icon={<Video size={17} />} />
          <DesktopIcon app="about" label="About" icon={<User size={17} />} />
          <DesktopIcon app="skills" label="Skills" icon={<Layers size={17} />} />
          <DesktopIcon app="experience" label="Experience" icon={<Cpu size={17} />} />
          <DesktopIcon app="terminal" label="Terminal" icon={<Terminal size={17} />} />
          <DesktopIcon app="files" label="Files" icon={<Folder size={17} />} />
          <DesktopIcon app="monitor" label="Monitor" icon={<Activity size={17} />} />
          <DesktopIcon app="contact" label="Contact" icon={<Mail size={17} />} />
          <DesktopIcon app="settings" label="Settings" icon={<Settings size={17} />} />
        </div>

        {settings.showWidgets ? <DesktopWidgets /> : null}

        {/* Windows */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {windows.map((win) => (
            <Window key={win.id} win={win} />
          ))}
        </div>

        <AnimatePresence>
          {menu ? (
            <ContextMenu
              x={menu.x}
              y={menu.y}
              onClose={() => setMenu(null)}
            />
          ) : null}
        </AnimatePresence>

        {/* Way back to the document version */}
        <Link
          href="/"
          className="absolute bottom-3 right-3 z-10 hidden text-[11px] text-[var(--os-faint)] transition-colors hover:text-[var(--os-text)] sm:block"
        >
          ← Read the site instead
        </Link>
      </main>

      <Dock />
      <CommandPalette />
    </div>
  );
}
