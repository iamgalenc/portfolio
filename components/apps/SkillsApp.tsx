"use client";

import { Package, Terminal, Cpu, Database, Video, Sparkles, Layers, Globe, Users, CheckCircle2 } from "lucide-react";
import { skills, profile } from "@/lib/data";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "NATURAL LANGUAGE PROCESSING": Sparkles,
  "DATA SCIENCE & MACHINE LEARNING": Cpu,
  "WEB SCRAPING & AUTOMATION": Terminal,
  "DATABASES & DATA WAREHOUSING": Database,
  "HARDWARE & EMBEDDED": Layers,
  "WEB DEVELOPMENT & DATA APPS": Globe,
  "CREATIVE & VIDEO EDITING": Video,
  "LEADERSHIP & ORGANIZATION": Users,
};

export default function SkillsApp() {
  return (
    <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto font-mono text-xs">
      {/* Header */}
      <div className="border-b-2 border-[var(--os-border)] pb-4">
        <div className="flex items-center gap-2">
          <span className="os-badge-stamp">SPEC::STACK_MATRIX</span>
          <span className="os-badge-stamp">ENGINEERING_TOOLING</span>
        </div>
        <h2 className="os-title-lg flex items-center gap-2 mt-1">
          <Terminal size={22} className="text-[var(--os-accent)]" />
          Technical Stack &amp; Capabilities Matrix
        </h2>
        <p className="font-sans text-[var(--os-muted)] mt-0.5">
          Machine learning models, scraping frameworks, database architectures, and production media suites.
        </p>
      </div>

      {/* Primary Highlights Strip */}
      <div className="os-panel p-5 space-y-3">
        <span className="os-kicker text-[var(--os-accent)]">PRIMARY SKILL SPECIALIZATIONS</span>
        <div className="flex flex-wrap gap-2">
          {profile.topSkills.map((ts) => (
            <span key={ts} className="os-chip-on text-xs py-1 px-2.5">
              {ts}
            </span>
          ))}
        </div>
      </div>

      {/* Detailed Skill Categories Grid */}
      <div className="space-y-4">
        {Object.entries(skills).map(([category, pkgs]) => {
          const Icon = CATEGORY_ICONS[category] || Package;
          return (
            <div key={category} className="os-panel p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--os-border)] pb-2">
                <h3 className="os-title flex items-center gap-2 text-sm text-[var(--os-text)]">
                  <Icon size={16} className="text-[var(--os-accent)]" />
                  {category}
                </h3>
                <span className="os-badge-stamp text-[9px]">{pkgs.length} TOOLS</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {pkgs.map((pkg) => (
                  <div
                    key={pkg}
                    className="border border-[var(--os-border)] bg-[var(--os-surface-2)] p-2.5 flex items-center gap-2 hover:border-[var(--os-border-ink)] transition-colors"
                  >
                    <CheckCircle2 size={13} className="text-[var(--os-accent)] shrink-0" />
                    <span className="truncate font-bold text-[var(--os-text)]">{pkg}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}