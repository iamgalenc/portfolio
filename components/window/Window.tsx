"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Copy, Grip, Minus, Square, X } from "lucide-react";
import type { WindowState } from "@/lib/os-context";
import { useOS } from "@/lib/os-context";
import { appComponents } from "@/lib/apps";

interface Props {
  win: WindowState;
}

export default function Window({ win }: Props) {
  const { activeWindowId, focusWindow, moveWindow, resizeWindow, minimizeWindow, toggleMaximize, closeWindow, isMobile, settings } =
    useOS();
  const frame = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ mode: "move" | "resize"; x: number; y: number; width: number; height: number; left: number; top: number } | null>(null);
  const active = activeWindowId === win.id;
  const AppComponent = appComponents[win.app];

  const reduced = settings.reducedMotion;
  const intensity = settings.animationIntensity;
  const duration =
    reduced || intensity === "low" ? 0.04 : intensity === "high" ? 0.16 : 0.1;

  function onPointerDown(e: React.PointerEvent) {
    if (!active) focusWindow(win.id);
    const node = frame.current;
    if (e.button !== 0 || !node?.parentElement || isMobile || win.maximized) return;
    const target = e.target as Element;
    const resizing = Boolean(target.closest("[data-resize]"));
    if (!resizing && (target.closest("button") || !target.closest("[data-drag-handle]"))) return;
    const rect = node.getBoundingClientRect();
    const area = node.parentElement.getBoundingClientRect();
    const left = Math.round(rect.left - area.left);
    const top = Math.round(rect.top - area.top);
    gesture.current = { mode: resizing ? "resize" : "move", x: e.clientX, y: e.clientY, left, top, width: node.offsetWidth, height: node.offsetHeight };
    if (resizing) moveWindow(win.id, left, top);
    node.setPointerCapture(e.pointerId);
  }

  function sizeTo(width: number, height: number, left: number, top: number) {
    const area = frame.current?.parentElement;
    if (!area) return;
    resizeWindow(win.id, Math.min(area.clientWidth - left, Math.max(320, width)), Math.min(area.clientHeight - top, Math.max(200, height)));
  }

  function onPointerMove(e: React.PointerEvent) {
    const start = gesture.current;
    const area = frame.current?.parentElement;
    if (!start || !area) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (start.mode === "resize") {
      sizeTo(start.width + dx, start.height + dy, start.left, start.top);
    } else {
      moveWindow(win.id, Math.max(0, Math.min(area.clientWidth - start.width, start.left + dx)),
        Math.max(0, Math.min(area.clientHeight - start.height, start.top + dy)));
    }
  }

  return (
    <motion.div
      ref={frame}
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: win.minimized ? 0 : 1, scale: win.minimized ? 0.98 : 1 }}
      transition={{ duration, ease: "easeOut" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onLostPointerCapture={() => { gesture.current = null; }}
      onFocusCapture={() => { if (!active) focusWindow(win.id); }}
      className={`absolute flex flex-col overflow-hidden border bg-[var(--os-surface)] ${
        active
          ? "border-[var(--os-border-strong)] shadow-[var(--os-shadow)]"
          : "border-[var(--os-border)]"
      } ${win.minimized ? "pointer-events-none" : "pointer-events-auto"}`}
      style={{
        zIndex: win.z,
        left: isMobile || win.maximized ? 0 : `clamp(0px, ${win.x}px, 100% - ${win.width}px)`,
        top: isMobile || win.maximized ? 0 : `clamp(0px, ${win.y}px, 100% - ${win.height}px)`,
        width: isMobile || win.maximized ? "100%" : `min(100%, ${win.width}px)`,
        height: isMobile || win.maximized ? "100%" : `min(100%, ${win.height}px)`,
      }}
      role="dialog"
      aria-label={win.title}
      aria-hidden={win.minimized}
      inert={win.minimized}
    >
      <div
        data-drag-handle
        onDoubleClick={event => {
          if (!isMobile && !(event.target as Element).closest("button")) toggleMaximize(win.id);
        }}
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
          {!isMobile && <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximize(win.id);
            }}
            aria-label={win.maximized ? "Restore size" : "Maximise"}
            className="grid h-7 w-7 place-items-center text-[var(--os-muted)] transition-colors hover:bg-[var(--os-surface-3)] hover:text-[var(--os-text)]"
          >
            {win.maximized ? <Copy size={11} /> : <Square size={11} />}
          </button>}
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
      {!isMobile && !win.maximized && <button data-resize className="window-grip"
        aria-label="Resize window with arrow keys or by dragging" title="Resize window"
        onKeyDown={event => {
          const delta: Record<string, [number, number]> = { ArrowRight:[24,0], ArrowLeft:[-24,0], ArrowDown:[0,24], ArrowUp:[0,-24] };
          const step = delta[event.key];
          const node = frame.current;
          if (!step || !node) return;
          event.preventDefault();
          moveWindow(win.id, node.offsetLeft, node.offsetTop);
          sizeTo(node.offsetWidth + step[0], node.offsetHeight + step[1], node.offsetLeft, node.offsetTop);
        }}><Grip size={12} aria-hidden="true" /></button>}
    </motion.div>
  );
}
