"use client";

import { Github, Linkedin, Mail, ExternalLink, Radio } from "lucide-react";
import { profile } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

const contactLinks = [
  {
    label: "DIRECT EMAIL",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    protocol: "SMTP // MAILTO",
    action: "EMAIL",
    desc: "Direct recruitment inquiries, collaboration proposals, and data projects",
  },
  {
    label: "LINKEDIN NETWORK",
    value: "linkedin.com/in/aryasatya-maheswara-galen-centrino",
    href: profile.linkedinUrl,
    icon: Linkedin,
    protocol: "HTTPS // PROFESSIONAL",
    action: "LINK",
    desc: "Career updates, network connections, and professional endorsements",
  },
  {
    label: "GITHUB REPOSITORIES",
    value: "github.com/iamgalenc",
    href: profile.githubUrl,
    icon: Github,
    protocol: "GIT // OPEN_SOURCE",
    action: "LINK",
    desc: "Source code for scrapers, hardware OLED daemons, and ML models",
  },
  {
    label: "KAGGLE NOTEBOOKS",
    value: "kaggle.com/aryasatyagalen",
    href: profile.kaggleUrl,
    icon: ExternalLink,
    protocol: "DATA // EXPERIMENTS",
    action: "LINK",
    desc: "Machine learning benchmarks, data analysis notebooks, and competitions",
  },
];

export default function ContactApp() {
  return (
    <div className="p-6 sm:p-8 space-y-6 select-text overflow-y-auto font-mono text-xs">
      {/* Header */}
      <div className="border-b-2 border-[var(--os-border)] pb-4">
        <div className="flex items-center gap-2">
          <span className="os-badge-stamp">NET::TRANSMISSION_CHANNELS</span>
          <span className="os-badge-stamp">STATUS: ONLINE</span>
        </div>
        <h2 className="os-title-lg flex items-center gap-2 mt-1">
          <Radio size={22} className="text-[var(--os-accent)] animate-pulse" />
          Transmission &amp; Network Channels
        </h2>
        <p className="font-sans text-[var(--os-muted)] mt-0.5">
          Reach out for data science roles, machine learning contracts, or freelance video editing projects.
        </p>
      </div>

      {/* Contact Cards List */}
      <div className="space-y-3">
        {contactLinks.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            onClick={() => soundFX.playClick(1.2)}
            className="os-panel group flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 transition-all hover:border-[var(--os-border-ink)] hover:bg-[var(--os-surface-3)] cursor-pointer"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[var(--os-border-strong)] bg-[var(--os-surface-2)] text-[var(--os-text)] group-hover:border-[var(--os-border-ink)] group-hover:bg-[var(--os-accent)] group-hover:text-[var(--os-accent-fg)] transition-all">
                <l.icon size={22} />
              </div>
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="font-display font-black text-base text-[var(--os-text)]">
                    {l.label}
                  </span>
                  <span className="os-badge-stamp text-[9px]">{l.protocol}</span>
                </div>
                <p className="os-body-sm text-[var(--os-muted)]">{l.desc}</p>
              </div>
            </div>

            <div
              className="flex items-center gap-2 self-start md:self-center border border-[var(--os-border)] bg-[var(--os-surface-2)] px-3 py-1.5 group-hover:border-[var(--os-border-ink)] transition-colors"
              title={l.value}
            >
              <span className="text-xs font-bold text-[var(--os-text)]">{l.action}</span>
              <ExternalLink size={13} className="text-[var(--os-accent)]" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}