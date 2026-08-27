"use client";

import { motion } from "motion/react";
import {
  Terminal,
  FolderKanban,
  Video,
  Settings,
  Sparkles,
  User,
  Search,
  Volume2,
} from "lucide-react";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

interface Props {
  x: number;
  y: number;
  onClose: () => void;
}

export default function ContextMenu({ x, y, onClose }: Props) {
  const { openApp, settings, setCommandPaletteOpen, toggleSound } = useOS();

  const items = [
    {
      label: "Quick Runner [Ctrl+K]",
      icon: Search,
      action: () => setCommandPaletteOpen(true),
    },
    {
      label: "Welcome Tour",
      icon: Sparkles,
      action: () => openApp("welcome"),
    },
    {
      label: "Home Profile",
      icon: User,
      action: () => openApp("home"),
    },
    {
      label: "Data Science Projects",
      icon: FolderKanban,
      action: () => openApp("projects"),
    },
    {
      label: "Video Portfolio",
      icon: Video,
      action: () => openApp("videos"),
    },
    {
      label: "Terminal Shell",
      icon: Terminal,
      action: () => openApp("terminal"),
    },
    {
      label: settings.soundEnabled ? "Mute Sound FX" : "Enable Sound FX",
      icon: Volume2,
      action: () => toggleSound(),
    },
    {
      label: "System Preferences",
      icon: Settings,
      action: () => openApp("settings"),
    },
  ];

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: settings.reducedMotion ? 0 : 0.08 }}
        className="fixed z-50 w-60 border-2 border-[var(--os-border-strong)] bg-[var(--os-surface)] p-1.5 shadow-[var(--os-shadow)] select-none font-mono text-xs"
        style={{
          left: Math.min(x, typeof window !== "undefined" ? window.innerWidth - 250 : x),
          top: Math.min(y, typeof window !== "undefined" ? window.innerHeight - 300 : y),
        }}
        role="menu"
      >
        <div className="px-2.5 py-1 text-[10px] font-bold text-[var(--os-muted)] border-b border-[var(--os-border)] mb-1">
          DESKTOP ACTIONS
        </div>
        {items.map((item, i) => (
          <div key={item.label}>
            {i === 1 && <div className="my-1 border-t border-[var(--os-border)]" />}
            {i === 6 && <div className="my-1 border-t border-[var(--os-border)]" />}
            <button
              onClick={() => {
                soundFX.playClick(1.0);
                item.action();
                onClose();
              }}
              className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left text-[var(--os-body)] hover:bg-[var(--os-surface-3)] hover:text-white transition-colors cursor-pointer"
              role="menuitem"
            >
              <item.icon size={14} className="text-[var(--os-muted)]" />
              <span>{item.label}</span>
            </button>
          </div>
        ))}
      </motion.div>
    </>
  );
}