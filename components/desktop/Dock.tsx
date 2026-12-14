"use client";

import { AppWindow, Box, ChartNoAxesColumn, Files, House, Images, LayoutGrid, PanelsTopLeft, Settings, Terminal } from "lucide-react";
import { useOS } from "@/lib/os-context";

const pinned = [
  ["terminal", "Terminal", Terminal],
  ["files", "Files", Files],
  ["viewer", "3D viewer", Box],
  ["videos", "Moving image", Images],
  ["monitor", "Monitor", ChartNoAxesColumn],
  ["settings", "Settings", Settings],
] as const;

export default function Dock() {
  const { windows, activeWindowId, openApp, minimizeWindow, restoreWindow, minimizeAllWindows,
    restoreAllWindows, tileWindows, setCommandPaletteOpen, isMobile } = useOS();
  const visible = windows.filter(win => !win.minimized);
  const minimized = windows.filter(win => win.minimized && !pinned.some(([app]) => app === win.app));
  return (
    <nav className="work-dock no-scrollbar" aria-label="Taskbar">
      <button title={visible.length ? "Show desktop" : "Restore windows"} aria-label={visible.length ? "Show desktop" : "Restore windows"}
        onClick={visible.length ? minimizeAllWindows : restoreAllWindows}><House /></button>
      {pinned.map(([app, label, Icon]) => {
        const win = windows.find(item => item.app === app);
        const active = win?.id === activeWindowId && !isMobile;
        return <button key={app} aria-label={label} title={label} aria-pressed={active}
          onClick={() => active && win ? minimizeWindow(win.id) : openApp(app)}><Icon /></button>;
      })}
      {minimized.map(win => <button key={win.id} aria-label={`Restore ${win.title}`} title={`Restore ${win.title}`}
        onClick={() => restoreWindow(win.id)}><AppWindow /><small>{win.title}</small></button>)}
      {!isMobile && visible.length > 1 && <button title="Tile windows" aria-label="Tile windows" onClick={tileWindows}><PanelsTopLeft /></button>}
      <button title="Launcher (Ctrl K)" aria-label="Launcher" onClick={() => setCommandPaletteOpen(true)}><LayoutGrid /></button>
    </nav>
  );
}
