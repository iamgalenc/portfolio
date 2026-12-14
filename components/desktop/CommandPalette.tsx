"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import {
  Search,
  Terminal,
  FolderKanban,
  Video,
  User,
  Palette,
  Volume2,
  VolumeX,
  ExternalLink,
  Cpu,
  Layers,
  Mail,
  BriefcaseBusiness,
  NotebookPen,
  Box,
  Files,
  Settings,
} from "lucide-react";
import { useOS } from "@/lib/os-context";
import { profile, projects, videoWorks } from "@/lib/data";

export default function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    openApp,
    settings,
    updateSettings,
    toggleSound,
  } = useOS();

  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setSelectedIndex(0);
      const id = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [commandPaletteOpen]);

  const actions = [
    {
      id: "app-home",
      title: "Home",
      subtitle: "Introduction and current work",
      group: "Windows",
      icon: User,
      action: () => openApp("home"),
    },
    {
      id: "app-projects",
      title: "Projects",
      subtitle: "Selected work, laboratory, archive",
      group: "Windows",
      icon: FolderKanban,
      action: () => openApp("projects"),
    },
    {
      id: "app-videos",
      title: "Moving image",
      subtitle: `${videoWorks.length} editing and shooting credits`,
      group: "Windows",
      icon: Video,
      action: () => openApp("videos"),
    },
    {
      id: "app-skills",
      title: "Skills",
      subtitle: "What I actually use",
      group: "Windows",
      icon: Layers,
      action: () => openApp("skills"),
    },
    {
      id: "app-terminal",
      title: "Terminal",
      subtitle: "Browse the content layer from a shell",
      group: "Windows",
      icon: Terminal,
      action: () => openApp("terminal"),
    },
    {
      id: "app-monitor",
      title: "Monitor",
      subtitle: "Browser and hardware readout",
      group: "Windows",
      icon: Cpu,
      action: () => openApp("monitor"),
    },
    ...([
      ["about", "About me", User],
      ["experience", "Experience", BriefcaseBusiness],
      ["contact", "Contact", Mail],
      ["files", "Files", Files],
      ["viewer", "3D viewer", Box],
      ["notes", "Scratchpad", NotebookPen],
      ["settings", "Settings", Settings],
    ] as const).map(([app, title, icon]) => ({
      id: `app-${app}`, title, subtitle: `Open ${title}`, group: "Windows", icon,
      action: () => openApp(app),
    })),
    {
      id: "theme-studio",
      title: "Theme: Studio",
      subtitle: "Silver and vermilion",
      group: "Appearance",
      icon: Palette,
      action: () => updateSettings({ theme: "mono" }),
    },
    {
      id: "theme-matrix",
      title: "Theme: Terminal green",
      subtitle: "Phosphor green",
      group: "Appearance",
      icon: Palette,
      action: () => updateSettings({ theme: "matrix" }),
    },
    {
      id: "theme-amber",
      title: "Theme: Amber CRT",
      subtitle: "Warm amber",
      group: "Appearance",
      icon: Palette,
      action: () => updateSettings({ theme: "amber" }),
    },
    {
      id: "theme-acid",
      title: "Theme: Acid",
      subtitle: "Lime on black",
      group: "Appearance",
      icon: Palette,
      action: () => updateSettings({ theme: "acid" }),
    },
    {
      id: "theme-cobalt",
      title: "Theme: Cobalt",
      subtitle: "Muted blue",
      group: "Appearance",
      icon: Palette,
      action: () => updateSettings({ theme: "cobalt" }),
    },
    {
      id: "toggle-sound",
      title: settings.soundEnabled
        ? "Mute interface sound"
        : "Enable interface sound",
      subtitle: "Short synthesised clicks",
      group: "System",
      icon: settings.soundEnabled ? VolumeX : Volume2,
      action: toggleSound,
    },
    ...projects.map((project) => ({
      id: `project-${project.id}`,
      title: project.name,
      subtitle: `${project.year} · ${project.kind}`,
      group: "Projects",
      icon: FolderKanban,
      action: () => router.push(`/projects/${project.id}`),
    })),
    {
      id: "link-github",
      title: "GitHub profile",
      subtitle: profile.github,
      group: "Elsewhere",
      icon: ExternalLink,
      action: () => window.open(profile.githubUrl, "_blank"),
    },
    {
      id: "link-linkedin",
      title: "LinkedIn profile",
      subtitle: "The formal version of this page",
      group: "Elsewhere",
      icon: ExternalLink,
      action: () => window.open(profile.linkedinUrl, "_blank"),
    },
  ];

  const filtered = actions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  function execute(item: (typeof actions)[number]) {
    setCommandPaletteOpen(false);
    item.action();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filtered.length) % (filtered.length || 1)
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) execute(filtered[selectedIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setCommandPaletteOpen(false);
    }
  }

  if (!commandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[99999] flex items-start justify-center bg-black/60 px-4 pt-20 sm:pt-28"
        onClick={() => setCommandPaletteOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: settings.reducedMotion ? 0 : 0.1 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label="Launcher"
          className="w-full max-w-xl overflow-hidden border border-[var(--os-border-strong)] bg-[var(--os-surface)] shadow-[var(--os-shadow)]"
        >
          <div className="flex items-center gap-3 border-b border-[var(--os-border)] px-4 py-3">
            <Search size={15} className="shrink-0 text-[var(--os-muted)]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search projects, windows, appearance…"
              className="os-input flex-1 text-[14px] placeholder:text-[var(--os-faint)]"
              aria-label="Search"
            />
            <span className="kicker hidden sm:block">Esc</span>
          </div>

          <div className="max-h-80 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <p className="px-4 py-8 text-center text-[13px] text-[var(--os-muted)]">
                Nothing matches “{query}”.
              </p>
            ) : (
              filtered.map((item, index) => {
                const isSelected = index === selectedIndex;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => execute(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? "bg-[var(--os-surface-2)] text-[var(--os-text)]"
                        : "text-[var(--os-body)]"
                    }`}
                  >
                    <Icon
                      size={14}
                      className={
                        isSelected
                          ? "text-[var(--os-accent)]"
                          : "text-[var(--os-muted)]"
                      }
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px]">
                        {item.title}
                      </span>
                      <span className="block truncate text-[11.5px] text-[var(--os-muted)]">
                        {item.subtitle}
                      </span>
                    </span>
                    <span className="kicker shrink-0 text-[9px]">
                      {item.group}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--os-border)] px-4 py-2 text-[11px] text-[var(--os-faint)]">
            <span className="font-mono">↑↓ navigate · enter select</span>
            <span className="font-mono">{filtered.length} results</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
