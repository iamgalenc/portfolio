"use client";

import { Sparkles, Palette, Settings, Volume2, VolumeX, Eye, Radio } from "lucide-react";
import { useOS, type OSTheme } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

export default function SettingsApp() {
  const { settings, updateSettings, openApp, toggleSound } = useOS();

  const themes: { id: OSTheme; name: string; desc: string; preview: string }[] = [
    { id: "mono", name: "RAW MONOCHROME", desc: "Stark black & white brutalist ink", preview: "bg-white text-black" },
    { id: "matrix", name: "CYBER MATRIX", desc: "Terminal phosphor green on jet black", preview: "bg-[#00ff66] text-black" },
    { id: "amber", name: "AMBER CRT 1984", desc: "Warm vintage phosphor cathode glow", preview: "bg-[#ffb000] text-black" },
    { id: "acid", name: "NEO ACID", desc: "High-voltage industrial cyber yellow", preview: "bg-[#e2f80d] text-black" },
    { id: "cobalt", name: "COBALT SYS", desc: "Deep cobalt electric blue & cyan", preview: "bg-[#00d2ff] text-black" },
  ];

  const wallpaperOptions = [
    { id: "waves", name: "ASCII Waves Canvas" },
    { id: "grid", name: "Matrix Grid Lines" },
    { id: "dots", name: "Cyber Radar Dots" },
    { id: "solid", name: "Deep Solid Pitch" },
  ];

  return (
    <div className="p-6 sm:p-8 select-none overflow-y-auto space-y-6 font-mono text-xs">
      {/* Header */}
      <div className="border-b-2 border-[var(--os-border)] pb-4">
        <div className="flex items-center gap-2">
          <span className="os-badge-stamp">SYS::CONFIG_PREFS</span>
          <span className="os-badge-stamp">SETTINGS_V2</span>
        </div>
        <h2 className="os-title-lg flex items-center gap-2 mt-1">
          <Settings size={22} className="text-[var(--os-accent)]" />
          SYSTEM PREFERENCES &amp; WORKSPACE CONFIG
        </h2>
        <p className="font-sans text-[var(--os-muted)] mt-0.5">
          Color themes, Web Audio sound FX, desktop widgets, and wallpaper canvas.
        </p>
      </div>

      <div className="space-y-5">
        {/* 1. OS Themes Palette Selection */}
        <div className="os-panel p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
            <Palette size={16} className="text-[var(--os-accent)]" />
            <h3 className="os-title text-sm">Operating System Colorways</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => updateSettings({ theme: t.id })}
                className={`p-3 text-left border-2 transition-all cursor-pointer ${
                  settings.theme === t.id
                    ? "border-[var(--os-border-ink)] bg-[var(--os-surface-3)] shadow-[var(--os-shadow-sm)]"
                    : "border-[var(--os-border)] bg-[var(--os-surface-2)] hover:border-[var(--os-border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-xs text-[var(--os-text)]">{t.name}</span>
                  <span className={`h-3 w-3 border border-black ${t.preview}`} />
                </div>
                <p className="text-[10px] text-[var(--os-muted)] leading-tight">{t.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Audio Sound FX Toggle */}
        <div className="os-panel p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {settings.soundEnabled ? (
                <Volume2 size={16} className="text-[var(--os-accent)]" />
              ) : (
                <VolumeX size={16} className="text-[var(--os-muted)]" />
              )}
              <h3 className="os-title text-sm">WEB AUDIO DSP SOUND EFFECTS</h3>
            </div>
            <button
              onClick={toggleSound}
              className={settings.soundEnabled ? "os-chip-on cursor-pointer" : "os-chip cursor-pointer"}
            >
              {settings.soundEnabled ? "● AUDIO ACTIVE" : "○ AUDIO MUTED"}
            </button>
          </div>
          <p className="text-[var(--os-muted)] text-[11px]">
            Synthesizes tactile mechanical switch clicks, window spawn pop sounds, and diagnostic beeps via Web Audio API without downloading external audio files.
          </p>
        </div>

        {/* 3. Desktop Widgets & Telemetry Toggle */}
        <div className="os-panel p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-[var(--os-accent)]" />
              <h3 className="os-title text-sm">Desktop HUD &amp; Scratchpad Widgets</h3>
            </div>
            <button
              onClick={() => updateSettings({ showWidgets: !settings.showWidgets })}
              className={settings.showWidgets ? "os-chip-on cursor-pointer" : "os-chip cursor-pointer"}
            >
              {settings.showWidgets ? "● WIDGETS VISIBLE" : "○ WIDGETS HIDDEN"}
            </button>
          </div>
          <p className="text-[var(--os-muted)] text-[11px]">
            Displays the live Oscilloscope waveform graph, CPU/RAM telemetry meter, and desktop scratchpad memo.
          </p>
        </div>

        {/* 4. Desktop Wallpaper Matrix */}
        <div className="os-panel p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
            <Radio size={16} className="text-[var(--os-accent)]" />
            <h3 className="os-title text-sm">Desktop Wallpaper Canvas</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {wallpaperOptions.map((w) => (
              <button
                key={w.id}
                onClick={() => updateSettings({ wallpaper: w.id })}
                className={
                  settings.wallpaper === w.id
                    ? "os-chip-on justify-center py-2 cursor-pointer"
                    : "os-chip justify-center py-2 cursor-pointer hover:border-[var(--os-border-ink)]"
                }
              >
                {w.name}
              </button>
            ))}
          </div>
        </div>

        {/* 5. Tour Launcher */}
        <div className="os-panel flex items-center justify-between p-5">
          <div>
            <p className="font-display font-bold text-[var(--os-text)] text-sm">First-Time Setup Tour</p>
            <p className="text-[var(--os-muted)] mt-0.5">Re-launch the introductory system walkthrough</p>
          </div>
          <button
            onClick={() => {
              soundFX.playClick(1.2);
              openApp("welcome");
            }}
            className="os-btn flex items-center gap-1.5"
          >
            <Sparkles size={14} /> LAUNCH TOUR
          </button>
        </div>
      </div>
    </div>
  );
}