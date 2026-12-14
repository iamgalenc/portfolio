"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile, socials } from "@/lib/data";

const NAV = [
  { href: "/portfolio#work", label: "Work" },
  { href: "/portfolio#laboratory", label: "Laboratory" },
  { href: "/portfolio#archive", label: "Archive" },
  { href: "/resume", label: "Résumé" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[var(--os-bg)] text-[var(--os-text)]">
      <header className="no-print sticky top-0 z-40 border-b border-[var(--os-border)] bg-[var(--os-bg)]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-3 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-0 lg:px-8">
          <Link href="/" className="group flex items-baseline gap-3">
            <span className="display-md font-semibold tracking-[-0.02em] text-[var(--os-text)]">
              {profile.shortName}
            </span>
            <span className="meta hidden text-[var(--os-faint)] sm:inline">
              data · video
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar -mx-1 px-1"
          >
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 px-2.5 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "text-[var(--os-text)]"
                      : "text-[var(--os-muted)] hover:text-[var(--os-text)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/workspace"
              className="ml-2 flex shrink-0 items-center gap-1.5 border border-[var(--os-border)] px-2.5 py-1.5 text-[13px] text-[var(--os-text)] transition-colors hover:border-[var(--os-border-strong)] hover:bg-[var(--os-surface-2)]"
            >
              <span
                className="h-1.5 w-1.5 bg-[var(--os-accent)]"
                aria-hidden="true"
              />
              Workspace
            </Link>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      <footer className="no-print border-t border-[var(--os-border)]">
        <div className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <p className="display-md">{profile.shortName}</p>
              <p className="body-copy mt-2 text-[13.5px]">
                {profile.roleLine}
              </p>
              <p className="meta mt-4 text-[var(--os-faint)]">
                {profile.location} · {profile.year}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-3 sm:gap-x-16">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group"
                >
                  <span className="kicker text-[var(--os-faint)]">
                    {s.label}
                  </span>
                  <span className="mt-1 block text-[13px] text-[var(--os-body)] transition-colors group-hover:text-[var(--os-accent)]">
                    {s.value}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[var(--os-border)] pt-4 text-[11px] text-[var(--os-faint)] sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono">
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span className="font-mono">
              Set in Instrument Sans, Instrument Serif & DM Mono
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
