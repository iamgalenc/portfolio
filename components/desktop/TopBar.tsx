"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Wifi,
  Battery,
  Palette,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useOS, type OSTheme } from "@/lib/os-context";
import { profile } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

const THEMES: { id: OSTheme; label: string; bg: string; border: string }[] = [
  { id: "mono", label: "RAW MONO", bg: "#ffffff", border: "#333333" },
  { id: "matrix", label: "MATRIX", bg: "#00ff66", border: "#00ff66" },
  { id: "amber", label: "AMBER 1984", bg: "#ffb000", border: "#ffb000" },
  { id: "acid", label: "NEO ACID", bg: "#e2f80d", border: "#e2f80d" },
  { id: "cobalt", label: "COBALT SYS", bg: "#00d2ff", border: "#00d2ff" },
];

export default function TopBar() {
  const {
    openApp,
    settings,
    updateSettings,
    toggleSound,
  } = useOS();

  const [time, setTime] = useState("");
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className="relative z-50 flex h-11 sm:h-12 shrink-0 items-center justify-between border-b-2 border-[var(--os-border-strong)] bg-[var(--os-bg)] px-3 sm:px-5 select-none font-mono text-xs text-[var(--os-text)]"
      suppressHydrationWarning
    >
      {/* Left Menu & System Identity */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-2.5 py-1 border border-[var(--os-border-strong)] bg-[var(--os-surface-2)] text-[var(--os-text)] select-none">
          {!logoError && profile.osLogo ? (
            <div className="relative h-4 w-4 shrink-0 overflow-hidden">
              <Image
                src={profile.osLogo}
                alt="centrinOS logo"
                fill
                sizes="16px"
                className="object-contain"
                onError={() => setLogoError(true)}
              />
            </div>
          ) : (
            <span className="font-bold">■</span>
          )}
          <span className="font-bold tracking-wider font-display text-xs sm:text-base">
            CENTRinOS
          </span>
          <span className="text-[10px] text-[var(--os-muted)] hidden sm:inline">v2.6</span>
        </div>
      </div>

      {/* Center: True-Center Clock */}
      <button
        onClick={() => openApp("settings")}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2 sm:px-2.5 py-1 font-bold text-[var(--os-text)] border border-[var(--os-border-strong)] bg-[var(--os-surface)] hover:border-[var(--os-border-ink)] transition-colors cursor-pointer"
        aria-label="Clock and settings"
        suppressHydrationWarning
      >
        {time || "--:--:--"}
      </button>

      {/* Right: Sound, Theme & Network */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Sound FX & Equalizer Toggle */}
        <button
          onClick={toggleSound}
          className={`flex items-center gap-1.5 px-2 py-1 border transition-colors cursor-pointer ${
            settings.soundEnabled
              ? "border-[var(--os-border-ink)] bg-[var(--os-surface-2)] text-[var(--os-text)]"
              : "border-[var(--os-border)] bg-[var(--os-surface)] text-[var(--os-muted)]"
          }`}
          title={settings.soundEnabled ? "Audio FX Active (Click to Mute)" : "Audio FX Muted (Click to Enable)"}
        >
          {settings.soundEnabled ? (
            <>
              <Volume2 size={13} className="text-[var(--os-accent)]" />
              <div className="hidden sm:flex items-end gap-0.5 h-3">
                <span className="w-0.5 bg-[var(--os-accent)] eq-bar-1" />
                <span className="w-0.5 bg-[var(--os-accent)] eq-bar-2" />
                <span className="w-0.5 bg-[var(--os-accent)] eq-bar-3" />
              </div>
            </>
          ) : (
            <>
              <VolumeX size={13} />
              <span className="text-[10px] hidden sm:inline">MUTED</span>
            </>
          )}
        </button>

        {/* Theme Quick Selector */}
        <div className="relative">
          <button
            onClick={() => {
              soundFX.playClick(0.9);
              setThemeMenuOpen((v) => !v);
            }}
            className="flex items-center gap-1.5 px-2 py-1 border border-[var(--os-border)] bg-[var(--os-surface)] hover:border-[var(--os-border-strong)] transition-colors cursor-pointer"
            title="Switch OS Theme"
            aria-label="Switch OS Theme"
          >
            <Palette size={13} />
            <span className="hidden sm:inline text-[11px] font-bold uppercase">
              {settings.theme}
            </span>
          </button>

          <AnimatePresence>
            {themeMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setThemeMenuOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute right-0 top-8 z-50 w-44 border-2 border-[var(--os-border-strong)] bg-[var(--os-surface)] p-1 shadow-[var(--os-shadow)]"
                >
                  <div className="px-2 py-1 text-[10px] font-bold text-[var(--os-muted)] border-b border-[var(--os-border)] mb-1">
                    SELECT OS THEME
                  </div>
                  {THEMES.map((th) => (
                    <button
                      key={th.id}
                      onClick={() => {
                        updateSettings({ theme: th.id });
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                        settings.theme === th.id
                          ? "bg-[var(--os-surface-3)] font-bold text-[var(--os-text)] border-l-2 border-[var(--os-border-ink)]"
                          : "text-[var(--os-body)] hover:bg-[var(--os-surface-2)]"
                      }`}
                    >
                      <span>{th.label}</span>
                      <span
                        className="h-2 w-2 border border-white/40"
                        style={{ backgroundColor: th.bg }}
                      />
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* System status stamps */}
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-[var(--os-muted)]">
          <span className="flex items-center gap-1 text-[var(--os-text)]">
            <Wifi size={13} />
            <span className="text-[10px] font-bold">ONLINE</span>
          </span>
          <span className="flex items-center gap-1">
            <Battery size={13} />
            <span className="text-[10px]">100%</span>
          </span>
        </div>
      </div>
    </header>
  );
}