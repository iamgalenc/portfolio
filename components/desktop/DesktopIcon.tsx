"use client";

import { useState } from "react";
import type { AppId } from "@/lib/data";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

interface Props {
  app: AppId;
  label: string;
  badge?: string;
  icon: React.ReactNode;
}

export default function DesktopIcon({ app, label, badge, icon }: Props) {
  const { openApp } = useOS();
  const [selected, setSelected] = useState(false);

  function handleClick() {
    soundFX.playClick(1.1);
    setSelected(true);
    openApp(app);
    setTimeout(() => setSelected(false), 250);
  }

  return (
    <button
      onClick={handleClick}
      className={`group relative flex w-20 sm:w-28 flex-col items-center gap-1.5 p-2 text-center cursor-pointer select-none outline-none transition-all ${
        selected
          ? "bg-[var(--os-surface-3)]"
          : "hover:bg-[var(--os-surface-2)]/70"
      }`}
      aria-label={label}
    >
      {/* Compact Brutalist Square Icon Container */}
      <div
        className={`relative flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center border-2 transition-all ${
          selected
            ? "border-[var(--os-border-ink)] bg-[var(--os-accent)] text-[var(--os-accent-fg)] shadow-[var(--os-shadow-sm)] translate-x-[1px] translate-y-[1px]"
            : "border-[var(--os-border-strong)] bg-[var(--os-surface)] text-[var(--os-text)] group-hover:border-[var(--os-border-ink)] group-hover:shadow-[var(--os-shadow)] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px]"
        }`}
      >
        {icon}
        {badge && (
          <span className="absolute -top-2 -right-2 bg-[var(--os-accent)] text-[var(--os-accent-fg)] font-mono text-[9px] font-extrabold px-1 py-0.5 border-2 border-black">
            {badge}
          </span>
        )}
      </div>

      {/* Label Badge */}
      <span className="font-mono text-[10px] sm:text-xs font-bold text-[var(--os-text)] bg-[var(--os-surface)] px-1.5 py-0.5 border border-[var(--os-border-strong)] group-hover:border-[var(--os-border-ink)] truncate max-w-full shadow-xs">
        {label}
      </span>
    </button>
  );
}