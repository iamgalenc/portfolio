"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FolderKanban,
  Video,
  Mail,
  ArrowRight,
  X,
} from "lucide-react";
import { profile } from "@/lib/data";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

type WelcomeTarget = "home" | "projects" | "videos" | "contact";

export default function WelcomeApp() {
  const { openApp, closeWindow, windows } = useOS();
  const [imgError, setImgError] = useState(false);

  function closeWelcome() {
    soundFX.playWindowClose();
    const win = windows.find((w) => w.app === "welcome");
    if (win) closeWindow(win.id);
  }

  function go(app: WelcomeTarget) {
    closeWelcome();
    openApp(app);
  }

  return (
    <div className="flex h-full flex-col bg-[var(--os-bg)] select-none overflow-y-auto font-mono text-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--os-border)] bg-[var(--os-surface)] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center border border-[var(--os-border-strong)] bg-[var(--os-bg)] text-[var(--os-text)] overflow-hidden">
            {profile.osLogo ? (
              <Image
                src={profile.osLogo}
                alt="centrinOS logo"
                fill
                sizes="32px"
                className="object-contain p-0.5"
              />
            ) : (
              <span className="font-display font-bold">c</span>
            )}
          </div>
          <div>
            <h1 className="font-display font-bold text-sm text-[var(--os-text)]">
              Welcome
            </h1>
            <p className="text-[10px] text-[var(--os-muted)]">{profile.name}</p>
          </div>
        </div>
        <button onClick={closeWelcome} className="os-btn-ghost flex items-center gap-1.5">
          <X size={13} /> CLOSE
        </button>
      </div>

      {/* Profile Section */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="os-panel p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center overflow-hidden border-2 border-[var(--os-border-ink)] bg-[var(--os-surface)] shadow-[var(--os-shadow-sm)]">
                {!imgError && profile.avatar ? (
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    fill
                    sizes="128px"
                    className="object-cover"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span className="font-display text-5xl font-bold text-[var(--os-text)]">
                    G
                  </span>
                )}
              </div>
            </div>

            {/* Identity */}
            <div className="space-y-3 min-w-0">
              <span className="os-badge-stamp">WELCOME</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--os-text)] leading-tight">
                Welcome to my portfolio
              </h2>
              <div>
                <p className="text-base font-bold text-[var(--os-accent)]">
                  {profile.name}
                </p>
                <p className="font-sans text-sm text-[var(--os-muted)] mt-0.5">
                  {profile.role} · {profile.secondaryRole} · {profile.university}
                </p>
              </div>
              <p className="os-body text-[var(--os-body)] leading-relaxed">
                {profile.tagline}
              </p>
            </div>
          </div>
        </div>
        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => go("projects")}
            className="os-panel flex flex-col items-start gap-2 p-4 text-left group hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] transition-all cursor-pointer"
          >
            <FolderKanban size={18} className="text-[var(--os-accent)]" />
            <span className="font-display font-bold text-sm text-[var(--os-text)]">
              Projects
            </span>
            <span className="text-[10px] text-[var(--os-muted)]">
              Machine learning, web apps &amp; hardware
            </span>
          </button>
          <button
            onClick={() => go("videos")}
            className="os-panel flex flex-col items-start gap-2 p-4 text-left group hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] transition-all cursor-pointer"
          >
            <Video size={18} className="text-[var(--os-accent)]" />
            <span className="font-display font-bold text-sm text-[var(--os-text)]">
              Videos
            </span>
            <span className="text-[10px] text-[var(--os-muted)]">
              Aftermovies, teasers &amp; short films
            </span>
          </button>
          <button
            onClick={() => go("contact")}
            className="os-panel flex flex-col items-start gap-2 p-4 text-left group hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] transition-all cursor-pointer"
          >
            <Mail size={18} className="text-[var(--os-accent)]" />
            <span className="font-display font-bold text-sm text-[var(--os-text)]">
              Contact
            </span>
            <span className="text-[10px] text-[var(--os-muted)]">
              Email, LinkedIn, GitHub &amp; Kaggle
            </span>
          </button>
        </div>

        {/* Enter Desktop */}
        <button
          onClick={() => go("home")}
          className="os-btn w-full flex items-center justify-center gap-2"
        >
          Enter Desktop <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

