"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Minus, Square, X } from "lucide-react";
import type { WindowState } from "@/lib/os-context";
import { useOS } from "@/lib/os-context";
import { appComponents } from "@/lib/apps";

interface Props {
  win: WindowState;
}

export default function Window({ win }: Props) {
  const { activeWindowId, focusWindow, moveWindow, minimizeWindow, toggleMaximize, closeWindow, isMobile, settings } =
    useOS();
  const [dragging, setDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const active = activeWindowId === win.id;
  const AppComponent = appComponents[win.app];

  const reduced = settings.reducedMotion;
  const intensity = settings.animationIntensity;
  const duration =
    reduced || intensity === "low" ? 0.04 : intensity === "high" ? 0.16 : 0.1;

  function onPointerDown(e: React.PointerEvent) {
    focusWindow(win.id);
    if (isMobile || win.maximized) return;
    const target = e.target as HTMLElement;
    if (target.closest("button") || !target.closest("[data-drag-handle]")) return;
    setDragging(true);
    dragOffset.current = { x: e.clientX - win.x, y: e.clientY - win.y };
    target.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging) return;
    moveWindow(
      win.id,
      Math.max(0, e.clientX - dragOffset.current.x),
      Math.max(0, e.clientY - dragOffset.current.y)
    );
  }

  function onPointerUp() {
    setDragging(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: win.minimized ? 0 : 1, scale: win.minimized ? 0.98 : 1 }}
      transition={{ duration, ease: "easeOut" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      className={`absolute flex flex-col overflow-hidden border bg-[var(--os-surface)] ${
        active
          ? "border-[var(--os-border-strong)] shadow-[var(--os-shadow)]"
          : "border-[var(--os-border)]"
      } ${win.minimized ? "pointer-events-none" : "pointer-events-auto"}`}
      style={{
        zIndex: win.z,
        left: isMobile || win.maximized ? 0 : win.x,
        top: isMobile || win.maximized ? 0 : win.y,
        width: isMobile || win.maximized ? "100%" : win.width,
        height: isMobile || win.maximized ? "100%" : win.height,
      }}
      role="dialog"
      aria-label={win.title}
      aria-hidden={win.minimized}
      inert={win.minimized}
    >
      <div
        data-drag-handle
        className={`flex h-9 shrink-0 cursor-grab items-center justify-between gap-3 border-b px-3 active:cursor-grabbing ${
          active
            ? "border-[var(--os-border)] bg-[var(--os-surface-2)]"
            : "border-[var(--os-border)] bg-[var(--os-surface)]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`h-1.5 w-1.5 shrink-0 ${
              active ? "bg-[var(--os-accent)]" : "bg-[var(--os-faint)]"
            }`}
          />
          <span
            className={`truncate text-[12.5px] ${
              active ? "text-[var(--os-text)]" : "text-[var(--os-muted)]"
            }`}
          >
            {win.title}
          </span>
          <span className="meta hidden shrink-0 text-[10px] text-[var(--os-faint)] sm:inline">
            {win.pid}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(win.id);
            }}
            aria-label="Minimise"
            className="grid h-7 w-7 place-items-center text-[var(--os-muted)] transition-colors hover:bg-[var(--os-surface-3)] hover:text-[var(--os-text)]"
          >
            <Minus size={13} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximize(win.id);
            }}
            aria-label="Maximise"
            className="grid h-7 w-7 place-items-center text-[var(--os-muted)] transition-colors hover:bg-[var(--os-surface-3)] hover:text-[var(--os-text)]"
          >
            <Square size={11} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(win.id);
            }}
            aria-label="Close"
            className="grid h-7 w-7 place-items-center text-[var(--os-muted)] transition-colors hover:bg-[var(--os-surface-3)] hover:text-[var(--os-text)]"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 select-text overflow-auto bg-[var(--os-bg)] text-[var(--os-text)]">
        <AppComponent />
      </div>
    </motion.div>
  );
}
