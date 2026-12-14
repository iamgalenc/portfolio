"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  Terminal,
  FolderKanban,
  Video,
  Settings,
  User,
  Search,
  Volume2,
  CornerDownLeft,
} from "lucide-react";
import { useOS } from "@/lib/os-context";

interface Props {
  x: number;
  y: number;
  onClose: () => void;
}

export default function ContextMenu({ x, y, onClose }: Props) {
  const { openApp, settings, setCommandPaletteOpen, toggleSound } = useOS();

  const items = [
    {
      label: "Command palette",
      hint: "Ctrl K",
      icon: Search,
      action: () => setCommandPaletteOpen(true),
    },
    { label: "Home", icon: User, action: () => openApp("home") },
    { label: "Projects", icon: FolderKanban, action: () => openApp("projects") },
    { label: "Moving image", icon: Video, action: () => openApp("videos") },
    { label: "Terminal", icon: Terminal, action: () => openApp("terminal") },
    {
      label: settings.soundEnabled ? "Mute sound" : "Enable sound",
      icon: Volume2,
      action: () => toggleSound(),
    },
    {
      label: "Settings",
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
        className="fixed z-50 w-56 border border-[var(--os-border)] bg-[var(--os-surface)] p-1 shadow-[var(--os-shadow)]"
        style={{
          left: Math.min(
            x,
            typeof window !== "undefined" ? window.innerWidth - 240 : x
          ),
          top: Math.min(
            y,
            typeof window !== "undefined" ? window.innerHeight - 320 : y
          ),
        }}
        role="menu"
      >
        {items.map((item) => (
          <button
            key={item.label}
            onClick={() => {
              item.action();
              onClose();
            }}
            className="flex w-full items-center gap-2.5 px-2.5 py-1.5 text-left text-[12.5px] text-[var(--os-body)] transition-colors hover:bg-[var(--os-surface-2)] hover:text-[var(--os-text)]"
            role="menuitem"
          >
            <item.icon size={13} className="text-[var(--os-muted)]" />
            <span className="flex-1">{item.label}</span>
            {item.hint ? (
              <span className="font-mono text-[10px] text-[var(--os-faint)]">
                {item.hint}
              </span>
            ) : null}
          </button>
        ))}

        <div className="my-1 border-t border-[var(--os-border)]" />
        <Link
          href="/portfolio"
          className="flex items-center gap-2.5 px-2.5 py-1.5 text-[12.5px] text-[var(--os-muted)] transition-colors hover:bg-[var(--os-surface-2)] hover:text-[var(--os-text)]"
          role="menuitem"
        >
          <CornerDownLeft size={13} />
          Back to the site
        </Link>
      </motion.div>
    </>
  );
}
