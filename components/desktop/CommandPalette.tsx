"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Terminal,
  FolderKanban,
  Video,
  User,
  Sparkles,
  Palette,
  Volume2,
  VolumeX,
  ExternalLink,
  X,
  Cpu,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useOS } from "@/lib/os-context";
import { projects, videoWorks, profile } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

export default function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    openApp,
    settings,
    updateSettings,
    toggleSound,
  } = useOS();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  const allActions = [
    // Apps
    {
      id: "app-home",
      title: "Open Home Profile",
      subtitle: "Bio, education, primary overview",
      category: "APPLICATIONS",
      icon: User,
      action: () => openApp("home"),
    },
    {
      id: "app-projects",
      title: "Open Data Science Projects",
      subtitle: "bikecomp, RunThing, Geo Text Mining, echelon",
      category: "APPLICATIONS",
      icon: FolderKanban,
      action: () => openApp("projects"),
    },
    {
      id: "app-videos",
      title: "Open Video Portfolio",
      subtitle: "Aftermovies, teasers, cinematography",
      category: "APPLICATIONS",
      icon: Video,
      action: () => openApp("videos"),
    },
    {
      id: "app-skills",
      title: "Open Technical Skills Matrix",
      subtitle: "NLP, PyTorch, BERT, Scrapers, SQL",
      category: "APPLICATIONS",
      icon: Layers,
      action: () => openApp("skills"),
    },
    {
      id: "app-terminal",
      title: "Open Terminal Shell",
      subtitle: "Execute interactive system commands",
      category: "APPLICATIONS",
      icon: Terminal,
      action: () => openApp("terminal"),
    },
    {
      id: "app-monitor",
      title: "Open System Telemetry",
      subtitle: "Hardware load & stats",
      category: "APPLICATIONS",
      icon: Cpu,
      action: () => openApp("monitor"),
    },
    {
      id: "app-welcome",
      title: "Open Welcome Tour",
      subtitle: "Intro & profile overview",
      category: "APPLICATIONS",
      icon: Sparkles,
      action: () => openApp("welcome"),
    },

    // Themes
    {
      id: "theme-mono",
      title: "Switch Theme: RAW MONOCHROME",
      subtitle: "High contrast black and stark white",
      category: "THEMES",
      icon: Palette,
      action: () => updateSettings({ theme: "mono" }),
    },
    {
      id: "theme-matrix",
      title: "Switch Theme: CYBER MATRIX",
      subtitle: "Phosphor terminal green on jet black",
      category: "THEMES",
      icon: Palette,
      action: () => updateSettings({ theme: "matrix" }),
    },
    {
      id: "theme-amber",
      title: "Switch Theme: AMBER CRT 1984",
      subtitle: "Vintage monochrome amber glow",
      category: "THEMES",
      icon: Palette,
      action: () => updateSettings({ theme: "amber" }),
    },
    {
      id: "theme-acid",
      title: "Switch Theme: NEO ACID",
      subtitle: "High-voltage industrial cyber yellow",
      category: "THEMES",
      icon: Palette,
      action: () => updateSettings({ theme: "acid" }),
    },
    {
      id: "theme-cobalt",
      title: "Switch Theme: COBALT SYS",
      subtitle: "Deep electric blue and cyan",
      category: "THEMES",
      icon: Palette,
      action: () => updateSettings({ theme: "cobalt" }),
    },

    // Sound toggle
    {
      id: "toggle-sound",
      title: settings.soundEnabled ? "Mute Web Audio Sound FX" : "Enable Web Audio Sound FX",
      subtitle: "Tactile clicks, pops, and chimes",
      category: "SYSTEM",
      icon: settings.soundEnabled ? VolumeX : Volume2,
      action: toggleSound,
    },

    // Projects Direct Jump
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      title: `Project: ${p.name}`,
      subtitle: `${p.category} — ${p.technology.slice(0, 3).join(", ")}`,
      category: "PROJECTS",
      icon: FolderKanban,
      action: () => openApp("projects"),
    })),

    // Videos Direct Jump
    ...videoWorks.map((v) => ({
      id: `vid-${v.id}`,
      title: `Video: ${v.title}`,
      subtitle: `${v.client} • ${v.category}`,
      category: "VIDEOS",
      icon: Video,
      action: () => openApp("videos"),
    })),

    // External
    {
      id: "ext-github",
      title: "Jump to GitHub Profile",
      subtitle: "github.com/iamgalenc",
      category: "EXTERNAL LINKS",
      icon: ExternalLink,
      action: () => window.open(profile.githubUrl, "_blank"),
    },
    {
      id: "ext-linkedin",
      title: "Jump to LinkedIn Profile",
      subtitle: "linkedin.com/in/aryasatya-maheswara-galen-centrino",
      category: "EXTERNAL LINKS",
      icon: ExternalLink,
      action: () => window.open(profile.linkedinUrl, "_blank"),
    },
  ];

  const filtered = allActions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  function executeItem(item: (typeof allActions)[0]) {
    soundFX.playClick(1.2);
    setCommandPaletteOpen(false);
    item.action();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      soundFX.playClick(0.9);
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      soundFX.playClick(0.9);
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        executeItem(filtered[selectedIndex]);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setCommandPaletteOpen(false);
    }
  }

  if (!commandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[99999] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-xs select-none"
        onClick={() => setCommandPaletteOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: settings.reducedMotion ? 0 : 0.1 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl border-2 border-[var(--os-border-strong)] bg-[var(--os-surface)] shadow-[var(--os-shadow)] overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b-2 border-[var(--os-border)] bg-[var(--os-surface-2)] px-4 py-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-[var(--os-accent)]" />
              <span className="font-bold text-[var(--os-text)]">CENTRinOS QUICK RUNNER // CMD_PALETTE</span>
            </div>
            <div className="flex items-center gap-3 text-[var(--os-muted)]">
              <span>[ESC] CLOSE</span>
              <button
                onClick={() => setCommandPaletteOpen(false)}
                className="hover:text-white"
                aria-label="Close"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Search Input Box */}
          <div className="flex items-center gap-3 border-b-2 border-[var(--os-border)] px-4 py-3 bg-[var(--os-surface)]">
            <Search size={18} className="text-[var(--os-muted)] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search apps, case studies, themes, or commands..."
              className="os-input flex-1 text-base font-mono placeholder:text-[var(--os-faint)]"
              aria-label="Command search"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-xs font-mono text-[var(--os-muted)] hover:text-white px-1.5 py-0.5 border border-[var(--os-border)]"
              >
                CLEAR
              </button>
            )}
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="p-8 text-center font-mono text-sm text-[var(--os-muted)]">
                [!] NO MATCHING SYSTEM COMMANDS FOUND FOR &ldquo;{query}&rdquo;
              </div>
            ) : (
              filtered.map((item, index) => {
                const isSelected = index === selectedIndex;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => executeItem(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left border transition-all cursor-pointer ${
                      isSelected
                        ? "border-[var(--os-border-ink)] bg-[var(--os-surface-3)] text-white shadow-[var(--os-shadow-sm)]"
                        : "border-transparent text-[var(--os-body)] hover:bg-[var(--os-surface-2)]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center border ${
                          isSelected
                            ? "border-[var(--os-border-ink)] bg-[var(--os-accent)] text-[var(--os-accent-fg)]"
                            : "border-[var(--os-border)] bg-[var(--os-surface-2)] text-[var(--os-muted)]"
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-sm font-bold truncate text-[var(--os-text)]">
                          {item.title}
                        </div>
                        <div className="text-xs font-mono text-[var(--os-muted)] truncate">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="os-badge-stamp text-[9px]">
                        {item.category}
                      </span>
                      <ArrowRight size={12} className={isSelected ? "opacity-100" : "opacity-0"} />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="flex items-center justify-between border-t border-[var(--os-border)] bg-[var(--os-surface-2)] px-4 py-2 text-[11px] font-mono text-[var(--os-muted)]">
            <div className="flex items-center gap-3">
              <span>↑↓ NAVIGATE</span>
              <span>[ENTER] SELECT</span>
            </div>
            <span>{filtered.length} RESULTS</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
