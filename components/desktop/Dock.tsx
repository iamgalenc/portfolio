"use client";

import { AppWindow, Grid2X2, Terminal, SlidersHorizontal, PanelsTopLeft } from "lucide-react";
import { useOS } from "@/lib/os-context";

export default function Dock() {
  const { openApp, windows, activeWindowId, focusWindow, minimizeWindow, restoreWindow, tileWindows, setCommandPaletteOpen, isMobile } = useOS();
  return (
    <footer className="work-dock" aria-label="Taskbar">
      <button className="launcher-key" onClick={() => setCommandPaletteOpen(true)}><Grid2X2 size={17}/> Launcher <kbd>Ctrl K</kbd></button>
      <button className="tool-key" onClick={() => openApp("terminal")} aria-label="Open terminal"><Terminal size={17}/><span>Terminal</span></button>
      <div className="task-list">
        {windows.map(win => {
          const active = !win.minimized && win.id === activeWindowId;
          return <button key={win.id} aria-pressed={active} onClick={() => win.minimized ? restoreWindow(win.id) : active ? minimizeWindow(win.id) : focusWindow(win.id)}><AppWindow size={14}/>{win.title}</button>;
        })}
      </div>
      {!isMobile && windows.filter(win => !win.minimized).length > 1 && <button className="tool-key" onClick={tileWindows} aria-label="Tile windows"><PanelsTopLeft size={16}/></button>}
      <button className="tool-key" onClick={() => openApp("settings")} aria-label="Open settings"><SlidersHorizontal size={16}/><span>Settings</span></button>
    </footer>
  );
}
