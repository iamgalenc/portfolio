"use client";

import { Briefcase, Calendar, Building2 } from "lucide-react";
import { experience } from "@/lib/data";

export default function ExperienceApp() {
  return (
    <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto font-mono text-xs">
      {/* Header */}
      <div className="border-b-2 border-[var(--os-border)] pb-4">
        <div className="flex items-center gap-2">
          <span className="os-badge-stamp">LOG::CAREER_HISTORY</span>
          <span className="os-badge-stamp">TRACK_RECORD</span>
        </div>
        <h2 className="os-title-lg flex items-center gap-2 mt-1">
          <Briefcase size={22} className="text-[var(--os-accent)]" />
          Professional Experience &amp; Leadership
        </h2>
        <p className="font-sans text-[var(--os-muted)] mt-0.5">
          Government internships, academic teaching assistantships, Generative AI traineeships, and commercial video production.
        </p>
      </div>

      {/* Timeline Entries */}
      <div className="space-y-4">
        {experience.map((e, index) => (
          <div
            key={e.role + e.organization}
            className="os-panel p-5 sm:p-6 space-y-3 transition-all hover:border-[var(--os-border-ink)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--os-border)] pb-3">
              <div>
                <span className="os-badge-stamp text-[var(--os-accent)] mb-1">
                  EXP_ENTRY // #{String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="os-title text-base sm:text-lg text-[var(--os-text)]">
                  {e.role}
                </h3>
              </div>
              <span className="os-badge-stamp flex items-center gap-1 text-xs">
                <Calendar size={12} /> {e.date}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold text-[var(--os-text)]">
              <Building2 size={15} className="text-[var(--os-accent)]" />
              <span>{e.organization}</span>
            </div>

            <p className="os-body text-[var(--os-body)] leading-relaxed">
              {e.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}