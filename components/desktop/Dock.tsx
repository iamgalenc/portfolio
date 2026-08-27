"use client";

import {
  Minimize2,
  XSquare,
  Search,
  LayoutGrid,
} from "lucide-react";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

export default function Dock() {
  const {
    windows,
    activeWindowId,
    focusWindow,
    minimizeWindow,
    restoreWindow,
    tileWindows,
    minimizeAllWindows,
    restoreAllWindows,
    closeAllWindows,
    setCommandPaletteOpen,
  } = useOS();

  const activeWindowsCount = windows.length;
  const nonMinimizedCount = windows.filter((w) => !w.minimized).length;

  return (
    <footer
      className="relative z-50 flex h-11 sm:h-12 shrink-0 items-center justify-between border-t-2 border-[var(--os-border-strong)] bg-[var(--os-bg)] px-3 sm:px-4 select-none font-mono text-xs overflow-hidden"
      aria-label="System Taskbar and Statusline"
    >
      {/* Left: Active Window Process Tabs (True Taskbar) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-[60%] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {activeWindowsCount === 0 ? (
          <div className="flex items-center gap-2 text-[var(--os-muted)] text-[11px] px-1">
            <span className="h-2 w-2 bg-[var(--os-faint)]" />
            <span>[NO_ACTIVE_TASKS<span className="hidden sm:inline"> // DESKTOP_STANDBY</span>]</span>
          </div>
        ) : (
          windows.map((win) => {
            const isActive = activeWindowId === win.id && !win.minimized;
            return (
              <button
                key={win.id}
                onClick={() => {
                  soundFX.playClick(1.0);
                  if (win.minimized) {
                    restoreWindow(win.id);
                  } else if (isActive) {
                    minimizeWindow(win.id);
                  } else {
                    focusWindow(win.id);
                  }
                }}
                className={`flex items-center gap-2 px-2.5 py-1 border transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "border-[var(--os-border-ink)] bg-[var(--os-surface-3)] text-[var(--os-text)] font-bold shadow-[var(--os-shadow-sm)]"
                    : win.minimized
                    ? "border-[var(--os-border)] bg-[var(--os-surface)] text-[var(--os-faint)] hover:text-[var(--os-muted)]"
                    : "border-[var(--os-border-strong)] bg-[var(--os-surface-2)] text-[var(--os-muted)] hover:border-[var(--os-border-ink)] hover:text-white"
                }`}
                title={`${win.title} (PID: ${win.pid})`}
              >
                <span
                  className={`h-2 w-2 border border-black ${
                    isActive
                      ? "bg-[var(--os-accent)] shadow-[0_0_6px_var(--os-accent)]"
                      : win.minimized
                      ? "bg-[var(--os-faint)]"
                      : "bg-[var(--os-border-strong)]"
                  }`}
                />
                <span className="text-[10px] text-[var(--os-muted)]">[{win.pid}]</span>
                <span className="truncate max-w-[140px] sm:max-w-[200px] text-[11px]">
                  {win.title}
                </span>
              </button>
            );
          })
        )}
      </div>

      {/* Right: Window Tiling & Tactical Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Quick Command Launcher */}
        <button
          onClick={() => {
            soundFX.playClick(1.2);
            setCommandPaletteOpen(true);
          }}
          className="hidden md:flex items-center gap-1.5 px-2 py-1 border border-[var(--os-border)] bg-[var(--os-surface)] text-[var(--os-muted)] hover:text-white hover:border-[var(--os-border-strong)] transition-colors cursor-pointer text-[11px]"
          title="Open Command Palette (Ctrl+K)"
        >
          <Search size={12} />
          <span>RUN [Ctrl+K]</span>
        </button>

        {/* Window arrangement controls (visible if windows open) */}
        {activeWindowsCount > 0 && (
          <div className="flex items-center gap-1 border-l border-[var(--os-border)] pl-1.5">
            <button
              onClick={tileWindows}
              className="flex items-center gap-1 px-2 py-1 border border-[var(--os-border)] bg-[var(--os-surface-2)] text-[var(--os-text)] hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] transition-colors cursor-pointer text-[11px]"
              title="Tile all open windows side-by-side"
            >
              <LayoutGrid size={12} />
              <span className="hidden sm:inline">TILE</span>
            </button>

            <button
              onClick={nonMinimizedCount > 0 ? minimizeAllWindows : restoreAllWindows}
              className="flex items-center gap-1 px-2 py-1 border border-[var(--os-border)] bg-[var(--os-surface-2)] text-[var(--os-text)] hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] transition-colors cursor-pointer text-[11px]"
              title={nonMinimizedCount > 0 ? "Minimize all windows" : "Restore all windows"}
            >
              <Minimize2 size={12} />
              <span className="hidden sm:inline">
                {nonMinimizedCount > 0 ? "MIN_ALL" : "RESTORE"}
              </span>
            </button>

            <button
              onClick={closeAllWindows}
              className="flex items-center gap-1 px-2 py-1 border border-red-900 bg-red-950/40 text-red-300 hover:bg-red-900 hover:text-white transition-colors cursor-pointer text-[11px]"
              title="Close all open windows"
            >
              <XSquare size={12} />
              <span className="hidden sm:inline">CLOSE_ALL</span>
            </button>
          </div>
        )}

        {/* Active Window Count Stamp */}
        <div className="border border-[var(--os-border)] bg-[var(--os-surface)] px-2 py-1 text-[10px] text-[var(--os-muted)] hidden lg:inline">
          TASKS: <strong className="text-[var(--os-text)]">{activeWindowsCount}</strong>
        </div>
      </div>
    </footer>
  );
}
