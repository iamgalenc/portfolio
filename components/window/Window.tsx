"use client";

import { useRef } from "react";
import { motion, useIsPresent } from "motion/react";
import { Copy, Grip, Minus, Square, X } from "@/components/DotIcons";
import type { AppId } from "@/lib/data";
import type { WindowState } from "@/lib/os-context";
import { useOS } from "@/lib/os-context";
import { appComponents } from "@/lib/apps";

const captions: Partial<Record<AppId, string>> = {
  terminal: ">_ terminal  /  galen@centrinOS:~",
  viewer: "viewer  /  3D studies",
  projects: "/work  /  projects",
  about: "/about  /  profile",
  contact: "/contact  /  get in touch",
};

interface Props {
  win: WindowState;
}

export default function Window({ win }: Props) {
  const { activeWindowId, focusWindow, moveWindow, resizeWindow, minimizeWindow, toggleMaximize, closeWindow, isMobile, settings } =
    useOS();
  const frame = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ mode: "move" | "resize"; x: number; y: number; width: number; height: number; left: number; top: number } | null>(null);
  const present = useIsPresent();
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
    if (win.arranged || resizing) {
      resizeWindow(win.id, node.offsetWidth, node.offsetHeight);
      moveWindow(win.id, left, top);
    }
    const handle = target.closest("[data-drag-handle], [data-resize]");
    handle?.setPointerCapture(e.pointerId);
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
      data-app={win.app}
      data-arranged={win.arranged && !win.maximized}
      data-minimized={win.minimized}
      data-full={win.maximized || (isMobile && !win.arranged)}
      data-active={active}
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: win.minimized ? 0 : 1, scale: win.minimized ? 0.98 : 1 }}
      exit={{
        opacity: 0, scale: .94, y: 12,
        transition: { duration: reduced || win.minimized ? 0 : .2, ease: [.4, 0, .7, .3] },
      }}
      transition={{ duration, ease: "easeOut" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onLostPointerCapture={() => { gesture.current = null; }}
      onFocusCapture={() => { if (!active) focusWindow(win.id); }}
      className={`os-window absolute flex flex-col overflow-hidden border bg-[var(--os-surface)] ${
        active
          ? "border-[var(--os-border-strong)] shadow-[var(--os-shadow)]"
          : "border-[var(--os-border)]"
      } ${win.minimized ? "pointer-events-none" : "pointer-events-auto"}`}
      style={{
        zIndex: win.z,
        left: win.arranged && !win.maximized ? undefined : isMobile || win.maximized ? 0 : `clamp(0px, ${win.x}px, 100% - ${win.width}px)`,
        top: win.arranged && !win.maximized ? undefined : isMobile || win.maximized ? 0 : `clamp(0px, ${win.y}px, 100% - ${win.height}px)`,
        width: win.arranged && !win.maximized ? undefined : isMobile || win.maximized ? "100%" : `min(100%, ${win.width}px)`,
        height: win.arranged && !win.maximized ? undefined : isMobile || win.maximized ? "100%" : `min(100%, ${win.height}px)`,
      }}
      role="dialog"
      aria-label={win.title}
      aria-hidden={win.minimized || !present}
      inert={win.minimized || !present}
    >
      <div
        data-drag-handle
        onDoubleClick={event => {
          if (!(event.target as Element).closest("button")) toggleMaximize(win.id);
        }}
        className={`flex h-9 shrink-0 cursor-grab items-center justify-between gap-3 border-b px-3 active:cursor-grabbing ${
          active
            ? "border-[var(--os-border)] bg-[var(--os-surface-2)]"
            : "border-[var(--os-border)] bg-[var(--os-surface)]"
        }`}
      >
        <span className="window-caption truncate">{captions[win.app] ?? win.title}</span>
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(win.id);
            }}
            aria-label="Minimise"
            className="grid h-7 w-7 place-items-center text-[var(--os-muted)] transition-colors hover:bg-[var(--os-surface-3)] hover:text-[var(--os-text)]"
          >
            <Minus size={14} />
          </button>
          {(!isMobile || win.arranged) && <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximize(win.id);
            }}
            aria-label={win.maximized ? "Restore size" : "Maximise"}
            className="grid h-7 w-7 place-items-center text-[var(--os-muted)] transition-colors hover:bg-[var(--os-surface-3)] hover:text-[var(--os-text)]"
          >
            {win.maximized ? <Copy size={14} /> : <Square size={14} />}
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

      <div className="window-content relative min-h-0 flex-1 select-text overflow-auto bg-[var(--os-bg)] text-[var(--os-text)]">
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
        }}><Grip size={14} aria-hidden="true" /></button>}
    </motion.div>
  );
}
