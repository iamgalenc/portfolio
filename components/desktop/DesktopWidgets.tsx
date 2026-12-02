"use client";

import Link from "next/link";
import { counts, profile } from "@/lib/data";
import { useOS } from "@/lib/os-context";

export default function DesktopWidgets() {
  const { openApp } = useOS();

  return (
    <aside className="pointer-events-none absolute right-5 top-5 z-10 hidden w-[268px] flex-col gap-3 lg:flex">
      <div className="pointer-events-auto border border-[var(--os-border)] bg-[var(--os-surface)]/85 p-4 backdrop-blur">
        <p className="kicker">{profile.year} · Malang</p>
        <p className="display-lg mt-2">{profile.headline}</p>
        <p className="body-copy mt-2 text-[12.5px]">{profile.status}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href={profile.emailUrl}
            className="link-underline text-[12px]"
          >
            Email
          </a>
          <Link href="/resume" className="link-underline text-[12px]">
            Résumé
          </Link>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-[12px]"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="pointer-events-auto border border-[var(--os-border)] bg-[var(--os-surface)]/85 p-4 backdrop-blur">
        <p className="kicker">Currently</p>
        <ul className="mt-2 space-y-2.5">
          {profile.now.map((item) => (
            <li key={item.label}>
              <p className="text-[12.5px] text-[var(--os-text)]">{item.value}</p>
              <p className="meta text-[10.5px] text-[var(--os-faint)]">
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="pointer-events-auto grid grid-cols-3 divide-x divide-[var(--os-border)] border border-[var(--os-border)] bg-[var(--os-surface)]/85 backdrop-blur">
        {[
          { label: "Selected", value: counts.selected },
          { label: "Lab", value: counts.lab },
          { label: "Videos", value: counts.videos },
        ].map((stat) => (
          <button
            key={stat.label}
            onClick={() =>
              openApp(stat.label === "Videos" ? "videos" : "projects")
            }
            className="px-2 py-2.5 text-center transition-colors hover:bg-[var(--os-surface-2)]"
          >
            <span className="block text-[16px] font-medium text-[var(--os-text)]">
              {stat.value}
            </span>
            <span className="kicker mt-0.5 text-[9px]">{stat.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
