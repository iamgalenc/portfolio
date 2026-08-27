"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import type { WindowState } from "@/lib/os-context";
import { useOS } from "@/lib/os-context";
import { appComponents } from "@/lib/apps";
import WindowHeader from "./WindowHeader";

interface Props {
  win: WindowState;
}

export default function Window({ win }: Props) {
  const {
    activeWindowId,
    focusWindow,
    moveWindow,
    isMobile,
    settings,
  } = useOS();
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
    if (!target.closest("[data-drag-handle]")) return;
    setDragging(true);
    dragOffset.current = {
      x: e.clientX - win.x,
      y: e.clientY - win.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging) return;
    const x = Math.max(0, e.clientX - dragOffset.current.x);
    const y = Math.max(0, e.clientY - dragOffset.current.y);
    moveWindow(win.id, x, y);
  }

  function onPointerUp() {
    setDragging(false);
  }

  const style: React.CSSProperties = {
    zIndex: win.z,
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{
        opacity: win.minimized ? 0 : 1,
        scale: win.minimized ? 0.96 : 1,
      }}
      transition={{ duration, ease: "easeOut" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      className={`absolute flex flex-col overflow-hidden border bg-[var(--os-surface)] transition-all ${
        active
          ? "border-[var(--os-border-ink)] shadow-[var(--os-shadow)]"
          : "border-[var(--os-border-strong)] shadow-[var(--os-shadow-black)]"
      } ${win.minimized ? "pointer-events-none" : "pointer-events-auto"}`}
      style={{
        ...style,
        left: isMobile || win.maximized ? 0 : win.x,
        top: isMobile || win.maximized ? 0 : win.y,
        width: isMobile || win.maximized ? "100%" : win.width,
        height: isMobile || win.maximized ? "100%" : win.height,
      }}
      role="dialog"
      aria-label={win.title}
      aria-hidden={win.minimized}
    >
      {/* Titlebar with Drag Handle */}
      <div data-drag-handle className="cursor-grab active:cursor-grabbing shrink-0">
        <WindowHeader id={win.id} pid={win.pid} title={win.title} active={active} />
      </div>

      {/* Main Window Application Content */}
      <div className="min-h-0 flex-1 overflow-auto bg-[var(--os-bg)] text-[var(--os-text)] relative select-text">
        <AppComponent />
      </div>

      {/* Brutalist Status Strip */}
      <div className="flex h-6 items-center justify-between border-t border-[var(--os-border)] bg-[var(--os-surface-2)] px-3 font-mono text-[10px] text-[var(--os-muted)] select-none shrink-0">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-[var(--os-accent)] inline-block" />
          <span className="font-bold text-[var(--os-text)]">STATUS::READY</span>
          <span className="hidden sm:inline text-[var(--os-faint)]">| THREAD: MAIN_0</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">MEM: ~42MB</span>
          <span>{win.maximized ? "MAXIMIZED" : `${Math.round(win.width)}×${Math.round(win.height)}`}</span>
        </div>
      </div>
    </motion.div>
  );
}