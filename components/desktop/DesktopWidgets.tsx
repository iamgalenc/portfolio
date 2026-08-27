"use client";

import { useEffect, useRef } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Radio,
  FolderKanban,
  Video,
  GraduationCap,
} from "lucide-react";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";
import { projects, videoWorks, certifications, profile } from "@/lib/data";

/** Kaggle brand mark (not in lucide), drawn as an inline SVG. */
function KaggleIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 2h2v8.6L15.6 2h3.1l-6.9 8.5 7 10.5h-3.1L9.9 13 9 14v6H7V2z" />
    </svg>
  );
}

export default function DesktopWidgets() {
  const { settings, openApp } = useOS();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Oscilloscope canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId: number;
    let t = 0;

    const render = () => {
      t += 0.04;
      const w = (canvas.width = canvas.parentElement?.clientWidth || 280);
      const h = (canvas.height = 60);

      ctx.clearRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Signal wave
      ctx.beginPath();
      ctx.strokeStyle = "var(--os-border-ink, #ffffff)";
      ctx.lineWidth = 1.5;

      for (let x = 0; x < w; x++) {
        const xNorm = x / w;
        const wave =
          Math.sin(xNorm * 12 + t) * 16 +
          Math.sin(xNorm * 24 - t * 1.5) * 8 +
          Math.cos(xNorm * 6 + t * 0.8) * 6;
        const y = h / 2 + wave;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      frameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, []);

  if (!settings.showWidgets) return null;

  return (
    <aside
      aria-label="Desktop Widgets and Telemetry"
      className="pointer-events-none absolute right-4 sm:right-8 top-16 z-10 hidden xl:flex flex-col gap-5 w-76 select-none"
    >
      {/* 1. Industrial Telemetry HUD Box */}
      <div className="pointer-events-auto border-2 border-[var(--os-border-strong)] bg-[var(--os-surface)] p-4 shadow-[var(--os-shadow-sm)]">
        <div className="flex items-center justify-between border-b border-[var(--os-border)] pb-2 mb-3">
          <div className="flex items-center gap-2">
            <Radio size={14} className="text-[var(--os-accent)] animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase text-[var(--os-text)]">
              SYS::TELEMETRY_HUD
            </span>
          </div>
          <span className="os-badge-stamp text-[9px]">LIVE_NODE</span>
        </div>

        {/* Live Audio / Frequency Oscilloscope Canvas */}
        <div className="border border-[var(--os-border)] bg-[var(--os-bg)] p-1 mb-3">
          <canvas ref={canvasRef} className="w-full h-14 block" />
        </div>

        {/* Real portfolio stats (clickable) */}
        <div className="space-y-2.5 font-mono text-xs">
          {[
            {
              icon: FolderKanban,
              label: "DS PROJECTS",
              value: projects.length,
              pct: Math.min(100, projects.length * 18),
              app: "projects" as const,
            },
            {
              icon: Video,
              label: "VIDEO REELS",
              value: videoWorks.length,
              pct: Math.min(100, videoWorks.length * 9),
              app: "videos" as const,
            },
            {
              icon: GraduationCap,
              label: "CERTIFICATIONS",
              value: certifications.length,
              pct: Math.min(100, certifications.length * 16),
              app: "skills" as const,
            },
          ].map(({ icon: Icon, label, value, pct, app }) => (
            <button
              key={label}
              onClick={() => {
                soundFX.playClick(1.0);
                openApp(app);
              }}
              className="w-full text-left group cursor-pointer"
              title={`Open ${label} app`}
            >
              <div className="flex justify-between text-[var(--os-muted)] text-[11px] mb-1 group-hover:text-[var(--os-text)]">
                <span className="flex items-center gap-1.5">
                  <Icon size={12} />
                  {label}
                </span>
                <span className="font-bold text-[var(--os-text)]">
                  {String(value).padStart(2, "0")}
                </span>
              </div>
              <div className="h-2 w-full bg-[var(--os-bg)] border border-[var(--os-border)]">
                <div
                  className="h-full bg-[var(--os-accent)] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-3 pt-2 border-t border-[var(--os-border)] flex items-center justify-between text-[10px] font-mono text-[var(--os-muted)]">
          <span>HOST: centrinos-ub-node</span>
          <span className="text-[var(--os-text)] font-bold">KERNEL 6.12</span>
        </div>
      </div>

      {/* 2. Quick Connect Links */}
      <div className="pointer-events-auto border-2 border-[var(--os-border-strong)] bg-[var(--os-surface)] p-4 shadow-[var(--os-shadow-sm)]">
        <div className="flex items-center justify-between border-b border-[var(--os-border)] pb-2 mb-3">
          <div className="flex items-center gap-2">
            <Radio size={14} className="text-[var(--os-accent)]" />
            <span className="font-mono text-xs font-bold uppercase text-[var(--os-text)]">
              QUICK_CONNECT
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="os-btn-ghost flex items-center justify-center gap-1.5"
            title={`Email ${profile.email}`}
          >
            <Mail size={13} /> EMAIL
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="os-btn-ghost flex items-center justify-center gap-1.5"
            title="GitHub profile"
          >
            <Github size={13} /> GITHUB
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="os-btn-ghost flex items-center justify-center gap-1.5"
            title="LinkedIn profile"
          >
            <Linkedin size={13} /> LINKEDIN
          </a>
          <a
            href={profile.kaggleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="os-btn-ghost flex items-center justify-center gap-1.5"
            title="Kaggle profile"
          >
            <KaggleIcon /> KAGGLE
          </a>
        </div>
      </div>
    </aside>
  );
}
