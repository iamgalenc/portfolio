"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import {
  Folder,
  FolderKanban,
  Mail,
  User,
  Terminal,
  Sparkles,
  Video,
  Layers,
  Cpu,
  Settings,
} from "lucide-react";
import { useOS } from "@/lib/os-context";
import TopBar from "./TopBar";
import Dock from "./Dock";
import DesktopIcon from "./DesktopIcon";
import DesktopWidgets from "./DesktopWidgets";
import ContextMenu from "./ContextMenu";
import CommandPalette from "./CommandPalette";
import Window from "@/components/window/Window";
import BootScreen from "./BootScreen";
import AsciiWaveWallpaper from "./AsciiWaveWallpaper";
import CrtOverlay from "./CrtOverlay";

export default function Desktop() {
  const { windows, settings } = useOS();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const [booting, setBooting] = useState(true);

  function onContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    setMenu({ x: e.clientX, y: e.clientY });
  }

  const isWaveWallpaper = !settings.wallpaper || settings.wallpaper === "waves";

  return (
    <div
      className={`relative flex h-screen w-screen supports-[height:100dvh]:h-dvh supports-[width:100dvw]:w-dvw flex-col overflow-hidden select-none ${
        !isWaveWallpaper ? `wallpaper-${settings.wallpaper}` : "bg-[var(--os-bg)]"
      }`}
      onContextMenu={onContextMenu}
    >
      {/* Animated ASCII / Bitmap Waves Wallpaper */}
      {isWaveWallpaper && (
        <AsciiWaveWallpaper
          intensity={settings.animationIntensity}
          reducedMotion={settings.reducedMotion}
        />
      )}

      {/* Boot Screen Sequence */}
      <AnimatePresence>
        {booting && <BootScreen onComplete={() => setBooting(false)} />}
      </AnimatePresence>

      <TopBar />

      <main id="os-main" tabIndex={-1} className="relative min-h-0 flex-1 overflow-hidden">
        {/* Desktop Icons Grid with Large Bold Icons */}
        <div className="relative z-10 flex flex-col flex-wrap gap-2.5 sm:gap-6 p-3 sm:p-6 select-none max-h-[calc(100dvh-132px)] sm:max-h-[calc(100vh-180px)] w-fit">
          <DesktopIcon
            app="welcome"
            label="00_TOUR"
            badge="NEW"
            icon={<Sparkles size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="home"
            label="01_PROFILE"
            icon={<User size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="projects"
            label="02_PROJECTS"
            badge="ML/DS"
            icon={<FolderKanban size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="videos"
            label="03_VIDEOS"
            badge="4K"
            icon={<Video size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="skills"
            label="04_SKILLS"
            icon={<Layers size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="experience"
            label="05_CAREER"
            icon={<Cpu size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="terminal"
            label="06_CLI_SH"
            badge="BASH"
            icon={<Terminal size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="contact"
            label="07_CONTACT"
            icon={<Mail size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="files"
            label="08_FS_TREE"
            icon={<Folder size={30} strokeWidth={1.75} />}
          />
          <DesktopIcon
            app="settings"
            label="09_CONFIG"
            icon={<Settings size={30} strokeWidth={1.75} />}
          />
        </div>

        {/* Live Desktop Widgets & Decals (HUD, Oscilloscope, Scratchpad) */}
        <DesktopWidgets />

        {/* Draggable Windows container */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {windows.map((win) => (
            <Window key={win.id} win={win} />
          ))}
        </div>

        {/* Right Click Context menu */}
        <AnimatePresence>
          {menu && (
            <ContextMenu
              x={menu.x}
              y={menu.y}
              onClose={() => setMenu(null)}
            />
          )}
        </AnimatePresence>
      </main>

      <Dock />

      {/* Global Command Palette */}
      <CommandPalette />

      {/* Subtle CRT Scanlines & Screen Glow Overlay */}
      <CrtOverlay />
    </div>
  );
}