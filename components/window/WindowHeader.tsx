"use client";

import { Minus, Square, X } from "lucide-react";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

interface Props {
  id: string;
  pid: number;
  title: string;
  active: boolean;
}

export default function WindowHeader({ id, pid, title, active }: Props) {
  const { closeWindow, minimizeWindow, toggleMaximize } = useOS();

  return (
    <div
      className={`flex h-10 items-center justify-between border-b-2 px-3 select-none transition-colors font-mono text-xs ${
        active
          ? "border-[var(--os-border-ink)] bg-[var(--os-surface-3)] text-[var(--os-text)]"
          : "border-[var(--os-border)] bg-[var(--os-surface-2)] text-[var(--os-muted)]"
      }`}
    >
      {/* Title & Process Stamp */}
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className={`h-2.5 w-2.5 border border-black ${
            active ? "bg-[var(--os-accent)]" : "bg-[var(--os-faint)]"
          }`}
        />
        <span className="text-[10px] font-bold opacity-75 hidden sm:inline">
          [{pid}]
        </span>
        <span className="font-bold tracking-wide truncate uppercase">
          {title}
        </span>
      </div>

      {/* Sharp Brutalist Control Buttons */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            soundFX.playClick(0.8);
            minimizeWindow(id);
          }}
          aria-label="Minimize"
          className="flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center border border-[var(--os-border-strong)] bg-[var(--os-surface)] text-[var(--os-text)] hover:border-[var(--os-border-ink)] hover:bg-[var(--os-accent)] hover:text-[var(--os-accent-fg)] transition-colors cursor-pointer"
          title="Minimize"
        >
          <Minus size={12} strokeWidth={2.5} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            soundFX.playClick(1.1);
            toggleMaximize(id);
          }}
          aria-label="Maximize"
          className="flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center border border-[var(--os-border-strong)] bg-[var(--os-surface)] text-[var(--os-text)] hover:border-[var(--os-border-ink)] hover:bg-[var(--os-accent)] hover:text-[var(--os-accent-fg)] transition-colors cursor-pointer"
          title="Maximize"
        >
          <Square size={10} strokeWidth={2.5} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            soundFX.playWindowClose();
            closeWindow(id);
          }}
          aria-label="Close"
          className="flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center border border-[var(--os-border-strong)] bg-[var(--os-surface)] text-[var(--os-text)] hover:border-red-500 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
          title="Close"
        >
          <X size={12} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}