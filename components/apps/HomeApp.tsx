"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FolderKanban,
  Video,
  Mail,
  Terminal,
  ArrowRight,
} from "lucide-react";
import { profile, monitorStats } from "@/lib/data";
import { useOS } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

export default function HomeApp() {
  const { openApp } = useOS();
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex h-full flex-col justify-between p-6 sm:p-8 select-text overflow-y-auto space-y-6">
      {/* Top Industrial Header & Avatar Block */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 items-start">
        {/* Avatar Container with Brutalist Hard Outline & Decal */}
        <div className="relative mx-auto md:mx-0 shrink-0">
          <div className="relative flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center overflow-hidden border-2 border-[var(--os-border-ink)] bg-[var(--os-surface)] shadow-[var(--os-shadow)]">
            {!imgError && profile.avatar ? (
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                sizes="176px"
                priority
                className="object-cover contrast-110"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="font-display text-6xl font-black text-[var(--os-text)]">
                G
              </span>
            )}
          </div>
          <div className="absolute -bottom-3 -right-2 bg-[var(--os-accent)] text-[var(--os-accent-fg)] font-mono text-[9px] font-extrabold px-1.5 py-0.5 border-2 border-black">
            NODE_01
          </div>
        </div>

        {/* Bio & Information Hierarchy */}
        <div className="space-y-3 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="os-badge-stamp">SYS::ID // 235150400111001</span>
            <span className="os-badge-stamp">UB_DATA_SCIENCE</span>
            <span className="os-badge-stamp bg-emerald-950 text-emerald-300 border-emerald-500">
              ● {profile.status}
            </span>
          </div>

          <h1 className="os-hero text-[var(--os-text)]">
            {profile.name}
          </h1>

          <p className="font-mono text-sm sm:text-base font-bold text-[var(--os-accent)] tracking-wide">
            &gt; {profile.role.toUpperCase()} // {profile.secondaryRole.toUpperCase()}
          </p>

          <p className="os-body-lg text-[var(--os-body)] max-w-2xl leading-relaxed">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-[var(--os-muted)]">
            <span>LOC: {profile.location}</span>
            <span>•</span>
            <span>EDU: {profile.university}</span>
            <span>•</span>
            <span>DEG: {profile.degree}</span>
          </div>
        </div>
      </div>

      {/* Metric Quick Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "DATA SCIENCE REPOS", val: monitorStats.projects, app: "projects" as const },
          { label: "COMMERCIAL REELS", val: monitorStats.videos, app: "videos" as const },
          { label: "CERTIFICATIONS", val: monitorStats.certifications, app: "skills" as const },
          { label: "AWARDS & HONORS", val: monitorStats.awards, app: "about" as const },
        ].map((stat) => (
          <button
            key={stat.label}
            onClick={() => {
              soundFX.playClick();
              openApp(stat.app);
            }}
            className="os-panel p-3.5 text-left group hover:border-[var(--os-border-ink)] transition-all cursor-pointer"
          >
            <div className="os-stat text-2xl sm:text-3xl group-hover:text-[var(--os-accent)]">
              {stat.val}
            </div>
            <div className="os-stat-label mt-1">{stat.label}</div>
          </button>
        ))}
      </div>

      {/* Top Skills Stamped Bar */}
      <div className="os-panel p-4 sm:p-5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="os-kicker">CORE TECHNICAL FOCUS AREAS</span>
          <span className="os-meta-faint text-[10px]">BERT • PYTORCH • YOLO • STREAMLIT</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.topSkills.map((skill) => (
            <span key={skill} className="os-chip-on">
              {skill}
            </span>
          ))}
          {["Python", "Selenium / Scrapers", "SQL Data Warehouse", "Premiere Pro / After Effects"].map(
            (extra) => (
              <span key={extra} className="os-chip">
                {extra}
              </span>
            )
          )}
        </div>
      </div>

      {/* Quick App Launcher Grid */}
      <div className="space-y-2">
        <span className="os-kicker">WORKSTATION MODULES</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              app: "projects" as const,
              label: "Projects",
              desc: "Machine Learning, Scraping & Hardware",
              icon: FolderKanban,
            },
            {
              app: "videos" as const,
              label: "Video Reel",
              desc: "Aftermovies & Cinematic Media",
              icon: Video,
            },
            {
              app: "terminal" as const,
              label: "CLI Shell",
              desc: "Interactive command-line interface",
              icon: Terminal,
            },
            {
              app: "contact" as const,
              label: "Contact",
              desc: "Direct mail & social channels",
              icon: Mail,
            },
          ].map(({ app, label, desc, icon: Icon }) => (
            <button
              key={app}
              onClick={() => {
                soundFX.playClick(1.1);
                openApp(app);
              }}
              className="os-panel flex flex-col justify-between p-4 text-left group hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between w-full mb-3">
                <div className="flex h-9 w-9 items-center justify-center border border-[var(--os-border-strong)] bg-[var(--os-surface-2)] text-[var(--os-text)] group-hover:border-[var(--os-border-ink)] group-hover:bg-[var(--os-accent)] group-hover:text-[var(--os-accent-fg)]">
                  <Icon size={18} />
                </div>
                <ArrowRight size={14} className="text-[var(--os-muted)] group-hover:text-[var(--os-text)] group-hover:translate-x-1 transition-transform" />
              </div>
              <div>
                <span className="font-display font-black text-base text-[var(--os-text)] block">
                  {label}
                </span>
                <span className="font-mono text-xs text-[var(--os-muted)] block mt-0.5">
                  {desc}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}