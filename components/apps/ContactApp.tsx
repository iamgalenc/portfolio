"use client";

import { profile, socials } from "@/lib/data";

export default function ContactApp() {
  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">Contact</p>
      <h1 className="display-lg mt-2">The fastest way is email.</h1>
      <p className="body-copy mt-2 max-w-[46ch]">
        I read everything, even when I am slow to reply. Freelance edits,
        research collaborations, or a question about something on this site.
      </p>

      <a
        href={profile.emailUrl}
        className="mt-5 inline-flex items-baseline gap-2 border border-[var(--os-border)] px-3 py-2 text-[14px] text-[var(--os-text)] transition-colors hover:border-[var(--os-border-strong)] hover:bg-[var(--os-surface-2)]"
      >
        {profile.email}
        <span className="meta text-[10px]">↗</span>
      </a>

      <ul className="mt-7">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-baseline justify-between gap-4 border-t border-[var(--os-border)] py-3 transition-colors hover:bg-[var(--os-surface-2)]"
            >
              <span>
                <span className="block text-[13px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                  {social.label}
                </span>
                <span className="meta block text-[10.5px]">{social.note}</span>
              </span>
              <span className="meta shrink-0 truncate">{social.value}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="meta mt-6 text-[var(--os-faint)]">
        Based in {profile.location} · WIB (UTC+7)
      </p>
    </div>
  );
}
