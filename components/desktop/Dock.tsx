"use client";

import { House, LayoutGrid, Settings, Terminal } from "@/components/DotIcons";
import { useOS } from "@/lib/os-context";

export default function Dock() {
  const { windows, activeWindowId, openApp, minimizeWindow, minimizeAllWindows,
    restoreAllWindows, setCommandPaletteOpen, isMobile, arrangeDesktop } = useOS();
  const visible = windows.some(win => !win.minimized);
  const homeLabel = visible ? "Show desktop" : "Restore windows";

  function appButton(app: "terminal" | "settings", label: string, Icon: typeof Terminal) {
    const win = windows.find(item => item.app === app);
    const active = win?.id === activeWindowId && !isMobile;
    return (
      <button aria-label={label} title={label} aria-pressed={active}
        onClick={() => active && win ? minimizeWindow(win.id) : openApp(app)}>
        <Icon />
      </button>
    );
  }

  return (
    <nav className="work-dock no-scrollbar" aria-label="Taskbar">
      <button title={homeLabel} aria-label={homeLabel}
        onClick={visible ? minimizeAllWindows : windows.length ? restoreAllWindows : arrangeDesktop}><House /></button>
      {appButton("terminal", "Terminal", Terminal)}
      <button title="Launcher (Ctrl K)" aria-label="Launcher" onClick={() => setCommandPaletteOpen(true)}><LayoutGrid /></button>
      {appButton("settings", "Settings", Settings)}
    </nav>
  );
}
