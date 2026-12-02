"use client";

import Link from "next/link";
import { archiveIndex, counts } from "@/lib/data";

export default function FilesApp() {
  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">Files</p>
      <h1 className="display-lg mt-2">~/projects</h1>
      <p className="meta mt-2">
        {counts.projects} entries · three directories
      </p>

      <div className="mt-5 space-y-5">
        {archiveIndex.map((group) => (
          <section key={group.tier}>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] pb-1.5">
              <h2 className="kicker">
                /{group.tier}
              </h2>
              <span className="meta text-[10px]">{group.entries.length}</span>
            </div>
            <p className="body-copy mt-1.5 text-[11.5px]">{group.note}</p>

            <ul className="mt-2">
              {group.entries.map((entry) => (
                <li key={entry.id}>
                  <Link
                    href={`/projects/${entry.id}`}
                    className="group flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] py-2 transition-colors hover:bg-[var(--os-surface-2)]"
                  >
                    <span className="truncate font-mono text-[11.5px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                      {entry.id}
                    </span>
                    <span className="meta shrink-0 text-[10px]">
                      {entry.year}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="meta mt-6 text-[var(--os-faint)]">
        Mounted read-only. Everything is in <span className="font-mono">lib/data.ts</span>.
      </p>
    </div>
  );
}
