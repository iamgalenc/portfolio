"use client";

import { Command, Minimize2, LayoutGrid, X } from "lucide-react";
import { useOS } from "@/lib/os-context";

export default function Dock() {
  const {
    windows,
    activeWindowId,
    focusWindow,
    minimizeWindow,
    restoreWindow,
    tileWindows,
    closeAllWindows,
    setCommandPaletteOpen,
  } = useOS();

  return (
    <footer
      className="relative z-50 flex h-12 shrink-0 items-center justify-between border-t border-[var(--os-border)] bg-[var(--os-bg)] pl-3 pr-2"
      aria-label="Open windows"
    >
      <div className="flex min-w-0 items-center gap-1 overflow-x-auto no-scrollbar py-1">
        {windows.length === 0 ? (
          <span className="meta px-1 text-[var(--os-faint)]">
            No windows open — press ⌘K
          </span>
        ) : (
          windows.map((win) => {
            const isActive = activeWindowId === win.id && !win.minimized;
            return (
              <button
                key={win.id}
                onClick={() => {
                  if (win.minimized) restoreWindow(win.id);
                  else if (isActive) minimizeWindow(win.id);
                  else focusWindow(win.id);
                }}
                className={`flex shrink-0 items-center gap-2 border px-2.5 py-1 text-[12px] transition-colors ${
                  isActive
                    ? "border-[var(--os-border-strong)] bg-[var(--os-surface-2)] text-[var(--os-text)]"
                    : win.minimized
                      ? "border-transparent text-[var(--os-faint)] hover:text-[var(--os-muted)]"
                      : "border-transparent text-[var(--os-muted)] hover:bg-[var(--os-surface-2)] hover:text-[var(--os-text)]"
                }`}
                title={`${win.title} · pid ${win.pid}`}
              >
                <span
                  className={`h-1.5 w-1.5 ${
                    isActive ? "bg-[var(--os-accent)]" : "bg-[var(--os-faint)]"
                  }`}
                  aria-hidden="true"
                />
                {win.title}
              </button>
            );
          })
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden items-center gap-1.5 px-2 py-1 text-[11.5px] text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)] sm:flex"
          title="Command palette (Ctrl+K)"
        >
          <Command size={12} />
          <span className="font-mono">K</span>
        </button>

        {windows.length > 0 ? (
          <>
            <button
              onClick={tileWindows}
              className="grid h-8 w-8 place-items-center text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
              title="Tile windows"
              aria-label="Tile windows"
            >
              <LayoutGrid size={13} />
            </button>
            <button
              onClick={closeAllWindows}
              className="grid h-8 w-8 place-items-center text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
              title="Close all windows"
              aria-label="Close all windows"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="grid h-8 w-8 place-items-center text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
            title="Minimised windows"
            aria-label="Open command palette"
          >
            <Minimize2 size={13} />
          </button>
        )}
      </div>
    </footer>
  );
}
