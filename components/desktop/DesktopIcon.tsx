"use client";

import type { AppId } from "@/lib/data";
import { useOS } from "@/lib/os-context";

interface Props {
  app: AppId;
  label: string;
  icon: React.ReactNode;
}

export default function DesktopIcon({ app, label, icon }: Props) {
  const { openApp } = useOS();

  return (
    <button
      onClick={() => openApp(app)}
      className="group flex items-center gap-2.5 border border-transparent px-2 py-1.5 text-left text-[13px] text-[var(--os-body)] transition-colors hover:bg-[var(--os-surface-2)] hover:text-[var(--os-text)]"
      aria-label={`Open ${label}`}
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center border border-[var(--os-border)] bg-[var(--os-surface)] text-[var(--os-muted)] transition-colors group-hover:border-[var(--os-border-strong)] group-hover:text-[var(--os-accent)]">
        {icon}
      </span>
      {label}
    </button>
  );
}
