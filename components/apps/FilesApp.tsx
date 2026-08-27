"use client";

import { Folder, FileText, HardDrive } from "lucide-react";
import { fileSystem } from "@/lib/data";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

export default function FilesApp() {
  const { openApp } = useOS();

  return (
    <div className="p-6 sm:p-8 select-none overflow-y-auto space-y-6 font-mono text-xs">
      {/* Header */}
      <div className="border-b-2 border-[var(--os-border)] pb-4">
        <div className="flex items-center gap-2">
          <span className="os-badge-stamp">FS::TREE_EXPLORER</span>
          <span className="os-badge-stamp">MOUNT: /dev/centrinos</span>
        </div>
        <h2 className="os-title-lg flex items-center gap-2 mt-1">
          <HardDrive size={22} className="text-[var(--os-accent)]" />
          Virtual Filesystem Explorer
        </h2>
        <p className="font-sans text-[var(--os-muted)] mt-0.5">
          Directory Path: <strong className="text-[var(--os-text)]">/home/galen/portfolio/</strong> (POSIX Ext4)
        </p>
      </div>

      {/* Grid of Files & Folders with Larger Icons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {fileSystem.map((f) => (
          <button
            key={f.name}
            onClick={() => {
              soundFX.playClick(1.1);
              openApp(f.app as never);
            }}
            className="os-panel group flex flex-col items-start gap-3 p-4 text-left transition-all hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] cursor-pointer"
          >
            <div className="flex h-14 w-14 items-center justify-center border-2 border-[var(--os-border-strong)] bg-[var(--os-surface-2)] text-[var(--os-text)] group-hover:border-[var(--os-border-ink)] group-hover:bg-[var(--os-accent)] group-hover:text-[var(--os-accent-fg)] transition-all">
              {f.type === "folder" ? (
                <Folder size={28} strokeWidth={1.75} />
              ) : (
                <FileText size={28} strokeWidth={1.75} />
              )}
            </div>

            <div className="min-w-0 w-full">
              <p className="font-bold text-[var(--os-text)] truncate text-xs group-hover:text-[var(--os-accent)]">
                {f.name}
              </p>
              <div className="flex items-center justify-between text-[10px] text-[var(--os-muted)] mt-1">
                <span className="uppercase">{f.type}</span>
                <span>drwx</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}