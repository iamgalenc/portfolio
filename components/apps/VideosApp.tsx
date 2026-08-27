"use client";

import { useState } from "react";
import { Play, ExternalLink, Calendar, ArrowLeft, Volume2, Clapperboard, Lock } from "lucide-react";
import { videoWorks, type VideoWork } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

export default function VideosApp() {
  const [selected, setSelected] = useState<VideoWork | null>(null);

  if (selected) {
    return (
      <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto font-mono text-xs">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-[var(--os-border)] pb-4">
          <button
            onClick={() => {
              soundFX.playClick(0.9);
              setSelected(null);
            }}
            className="os-btn-ghost flex items-center gap-1.5"
          >
            <ArrowLeft size={13} /> [ESC] BACK_TO_TIMELINE
          </button>
          <span className="os-badge-stamp">REEL_ID // {selected.id}</span>
        </div>

        {/* Video Reel Specification Box */}
        <div className="os-panel p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--os-border)] pb-3">
            <span className="os-badge-stamp text-[var(--os-accent)]">
              {selected.category}
            </span>
            <span className="os-meta flex items-center gap-1.5 text-xs">
              <Calendar size={13} /> RELEASE_YEAR: {selected.year}
            </span>
          </div>

          <h1 className="os-title-xl text-[var(--os-text)]">
            {selected.title}
          </h1>

          {/* Timecode & Format Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border border-[var(--os-border)] bg-[var(--os-surface-2)] p-3 text-[11px]">
            <div>
              <span className="text-[var(--os-muted)] block text-[10px]">CLIENT / ORG</span>
              <strong className="text-[var(--os-text)] truncate block">{selected.client}</strong>
            </div>
            <div>
              <span className="text-[var(--os-muted)] block text-[10px]">PRODUCTION ROLE</span>
              <strong className="text-[var(--os-text)] truncate block">{selected.role}</strong>
            </div>
            <div>
              <span className="text-[var(--os-muted)] block text-[10px]">MASTER FORMAT</span>
              <strong className="text-[var(--os-text)]">DIGITAL FILE</strong>
            </div>
            <div>
              <span className="text-[var(--os-muted)] block text-[10px]">EDITING SUITE</span>
              <strong className="text-[var(--os-accent)]">PREMIERE / AE</strong>
            </div>
          </div>

          {/* Simulated Waveform / Timeline Visualizer */}
          <div className="border border-[var(--os-border)] bg-[var(--os-bg)] p-3 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] text-[var(--os-muted)]">
              <span className="flex items-center gap-1">
                <Volume2 size={12} className="text-[var(--os-accent)]" /> AUDIO_WAVEFORM_MONITOR (STEREO -14 LUFS)
              </span>
              <span>00:02:14:08</span>
            </div>
            <div className="flex items-end gap-1 h-8 px-1">
              {[40, 65, 80, 50, 95, 30, 75, 90, 45, 60, 85, 100, 70, 55, 90, 60, 40, 80, 95, 70, 50, 85, 60, 40, 90].map(
                (h, idx) => (
                  <span
                    key={idx}
                    className="flex-1 bg-[var(--os-border-strong)] hover:bg-[var(--os-accent)] transition-colors"
                    style={{ height: `${h}%` }}
                  />
                )
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2 pt-2">
            <span className="os-kicker">PRODUCTION DETAILS &amp; WORKFLOW</span>
            <p className="os-body-lg text-[var(--os-body)]">
              {selected.description}
            </p>
          </div>

          {/* External Reel Launch */}
          <div className="pt-3 border-t border-[var(--os-border)]">
            {selected.link ? (
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick(1.4)}
                className="os-btn flex items-center gap-2"
              >
                <Play size={14} fill="currentColor" /> WATCH MEDIA / DOCUMENTATION REEL
                <ExternalLink size={14} />
              </a>
            ) : (
              <div className="os-btn flex items-center gap-2 opacity-60 cursor-not-allowed w-fit">
                <Lock size={14} /> LINK_PRIVATE // ASSETS_TRANSFERRED_TO_CLIENT
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto">
      {/* Top Header */}
      <div className="border-b-2 border-[var(--os-border)] pb-5">
        <div className="flex items-center gap-2">
          <span className="os-badge-stamp">AV_SUITE // MOTION_MEDIA</span>
          <span className="os-badge-stamp">REELS: {videoWorks.length}</span>
        </div>
        <h2 className="os-title-lg flex items-center gap-2 mt-1">
          <Clapperboard size={22} className="text-[var(--os-accent)]" />
          Video Editing &amp; Cinematic Media
        </h2>
        <p className="os-lead text-xs sm:text-sm text-[var(--os-muted)] mt-1">
          High-energy aftermovies, promotional teasers, tournament highlights, and institutional media.
        </p>
      </div>

      {/* Video Reels Index */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {videoWorks.map((v, index) => (
          <button
            key={v.id}
            onClick={() => {
              soundFX.playClick(1.1);
              setSelected(v);
            }}
            className="os-panel group flex flex-col items-start gap-3 p-5 text-left transition-all hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] cursor-pointer"
          >
            <div className="flex w-full items-center justify-between border-b border-[var(--os-border)] pb-2 font-mono text-xs">
              <span className="os-kicker text-[10px] text-[var(--os-accent)]">
                {v.category}
              </span>
              <span className="font-mono text-xs font-bold text-[var(--os-muted)] group-hover:text-[var(--os-text)]">
                [REEL_0{index + 1}]
              </span>
            </div>

            <div className="space-y-2 flex-1">
              <h3 className="os-title group-hover:text-[var(--os-accent)] transition-colors">
                {v.title}
              </h3>
              <p className="font-mono text-xs font-bold text-[var(--os-muted)]">
                {v.client} • {v.role} ({v.year})
              </p>
              <p className="os-body-sm line-clamp-2 text-[var(--os-body)]">
                {v.description}
              </p>
            </div>

            <div className="mt-auto flex items-center justify-between w-full pt-3 border-t border-[var(--os-border)] text-xs font-mono text-[var(--os-muted)] group-hover:text-[var(--os-text)]">
              <span>INSPECT PRODUCTION SPEC</span>
              <span className="font-bold">→</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}