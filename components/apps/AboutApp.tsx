"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, GraduationCap, Globe, CheckCircle, BookOpen } from "lucide-react";
import { profile, certifications, awards } from "@/lib/data";

export default function AboutApp() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto font-mono text-xs">
      {/* Profile Overview Card */}
      <div className="os-panel p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--os-border)] pb-5">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden border-2 border-[var(--os-border-ink)] bg-[var(--os-surface)] shadow-[var(--os-shadow-sm)]">
              {!imgError && profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="80px"
                  className="object-cover contrast-110"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-white">
                  G
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="os-badge-stamp">NODE_OPERATOR</span>
                <span className="os-badge-stamp text-[var(--os-accent)]">NICKNAME: {profile.nickname}</span>
              </div>
              <h1 className="os-title-lg text-[var(--os-text)]">
                {profile.name}
              </h1>
              <p className="font-sans text-[var(--os-muted)] mt-0.5">
                {profile.role} • {profile.secondaryRole}
              </p>
            </div>
          </div>

          <span className="os-chip-on self-start sm:self-center">
            ● {profile.status}
          </span>
        </div>

        {/* Diagnostic Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border border-[var(--os-border)] bg-[var(--os-surface-2)] p-4">
          <p className="text-[var(--os-muted)]">
            <strong className="text-[var(--os-text)] uppercase font-bold">DEGREE //</strong> {profile.degree}
          </p>
          <p className="text-[var(--os-muted)]">
            <strong className="text-[var(--os-text)] uppercase font-bold">INSTITUTION //</strong> {profile.university}
          </p>
          <p className="text-[var(--os-muted)]">
            <strong className="text-[var(--os-text)] uppercase font-bold">CREATIVE //</strong> {profile.secondaryRole}
          </p>
          <p className="text-[var(--os-muted)]">
            <strong className="text-[var(--os-text)] uppercase font-bold">LOCATION //</strong> {profile.location}
          </p>
        </div>
      </div>

      {/* Biography & Background Narrative */}
      <div className="os-panel p-6 space-y-3">
        <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
          <BookOpen size={16} className="text-[var(--os-accent)]" />
          <h2 className="os-title text-sm">Biography &amp; Technical Background</h2>
        </div>
        <p className="os-body-lg text-[var(--os-body)] leading-relaxed">
          {profile.tagline}
        </p>
        <p className="os-body text-[var(--os-body)] leading-relaxed pt-1">
          Completed an internship at <strong>Diskominfo Kabupaten Malang</strong> contributing to sectoral statistical data initiatives and the development of a news monitoring and sentiment analysis system (<strong>Geo Text Mining</strong>) powered by a fine-tuned BERT model. Served as a <strong>Data Warehousing Teaching Assistant</strong> at Universitas Brawijaya and completed the <strong>Data Science &amp; Generative AI Traineeship</strong> at Celerates School (CAMP Batch 4, MBKM).
        </p>
      </div>

      {/* Languages & Awards in 2 columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Languages */}
        <div className="os-panel p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
            <Globe size={16} className="text-[var(--os-accent)]" />
            <h2 className="os-title text-sm">Spoken Languages</h2>
          </div>
          <div className="space-y-2">
            {profile.languages.map((l) => (
              <div key={l.lang} className="border border-[var(--os-border)] bg-[var(--os-surface-2)] p-2.5 flex items-center justify-between">
                <span className="font-bold uppercase text-[var(--os-text)] text-sm">{l.lang}</span>
                <span className="os-badge-stamp">{l.proficiency}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div className="os-panel p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
            <Award size={16} className="text-[var(--os-accent)]" />
            <h2 className="os-title text-sm">Honors &amp; Awards</h2>
          </div>
          <div className="space-y-2">
            {awards.map((a) => (
              <div key={a.title} className="border border-[var(--os-border)] bg-[var(--os-surface-2)] p-2.5 flex items-center justify-between">
                <div>
                  <span className="font-bold uppercase text-[var(--os-text)] block text-sm">{a.title}</span>
                  <span className="text-[10px] text-[var(--os-muted)]">{a.event}</span>
                </div>
                <span className="os-badge-stamp">{a.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="os-panel p-6 space-y-3">
        <div className="flex items-center gap-2 border-b border-[var(--os-border)] pb-2">
          <GraduationCap size={16} className="text-[var(--os-accent)]" />
          <h2 className="os-title text-sm">Certifications &amp; Academic Credentials</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {certifications.map((c) => (
            <div key={c.name} className="border border-[var(--os-border)] bg-[var(--os-surface-2)] p-3 flex items-center justify-between">
              <span className="flex items-center gap-2 text-[var(--os-text)] font-bold">
                <CheckCircle size={14} className="text-[var(--os-accent)] shrink-0" />
                {c.name}
              </span>
              <span className="text-[10px] text-[var(--os-muted)] hidden sm:inline">{[c.issuer, c.year].filter(Boolean).join(" · ")}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}