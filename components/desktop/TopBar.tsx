"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Palette, Volume2, VolumeX } from "lucide-react";
import { useOS, type OSTheme } from "@/lib/os-context";
import { profile } from "@/lib/data";

const THEMES: { id: OSTheme; label: string; swatch: string }[] = [
  { id: "mono", label: "Studio", swatch: "#d5e64c" },
  { id: "matrix", label: "Terminal green", swatch: "#6ee7a0" },
  { id: "amber", label: "Amber CRT", swatch: "#f5b942" },
  { id: "acid", label: "Acid", swatch: "#d5e64c" },
  { id: "cobalt", label: "Cobalt", swatch: "#7cc4ff" },
];

export default function TopBar() {
  const { openApp, settings, updateSettings, toggleSound } = useOS();
  const [time, setTime] = useState("");
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className="relative z-50 flex h-11 shrink-0 items-center justify-between border-b border-[var(--os-border)] bg-[var(--os-bg)] pl-4 pr-2"
      suppressHydrationWarning
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => openApp("home")}
          className="flex items-baseline gap-2 text-[14px] font-medium tracking-[-0.01em] text-[var(--os-text)]"
        >
          {profile.shortName}
          <span className="meta hidden text-[var(--os-faint)] sm:inline">
            workspace
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className="px-2 py-1 text-[12.5px] text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
          >
            Site
          </Link>
          <Link
            href="/#work"
            className="px-2 py-1 text-[12.5px] text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
          >
            Work
          </Link>
          <Link
            href="/resume"
            className="px-2 py-1 text-[12.5px] text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
          >
            Résumé
          </Link>
          <a
            href={profile.emailUrl}
            className="px-2 py-1 text-[12.5px] text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
          >
            Email
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={toggleSound}
          className="grid h-8 w-8 place-items-center text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
          title={
            settings.soundEnabled
              ? "Mute interface sound"
              : "Enable interface sound"
          }
          aria-label="Toggle interface sound"
        >
          {settings.soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>

        <div className="relative">
          <button
            onClick={() => setThemeMenuOpen((v) => !v)}
            className="grid h-8 w-8 place-items-center text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
            title="Theme"
            aria-label="Choose theme"
          >
            <Palette size={14} />
          </button>

          <AnimatePresence>
            {themeMenuOpen ? (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setThemeMenuOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.08 }}
                  className="absolute right-0 top-9 z-50 w-48 border border-[var(--os-border)] bg-[var(--os-surface)] p-1 shadow-[var(--os-shadow)]"
                >
                  <p className="kicker px-2 py-1.5">Theme</p>
                  {THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => {
                        updateSettings({ theme: theme.id });
                        setThemeMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-2 py-1.5 text-left text-[12.5px] transition-colors ${
                        settings.theme === theme.id
                          ? "text-[var(--os-text)]"
                          : "text-[var(--os-muted)] hover:bg-[var(--os-surface-2)] hover:text-[var(--os-text)]"
                      }`}
                    >
                      {theme.label}
                      <span
                        className="h-2.5 w-2.5"
                        style={{ backgroundColor: theme.swatch }}
                      />
                    </button>
                  ))}
                </motion.div>
              </>
            ) : null}
          </AnimatePresence>
        </div>

        <button
          onClick={() => openApp("settings")}
          className="meta px-2 py-1 text-[var(--os-muted)] transition-colors hover:text-[var(--os-text)]"
          suppressHydrationWarning
          aria-label="Open settings"
        >
          {time || "--:--"}
        </button>
      </div>
    </header>
  );
}
