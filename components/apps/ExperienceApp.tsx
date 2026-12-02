"use client";

import Link from "next/link";
import { experience } from "@/lib/data";

export default function ExperienceApp() {
  return (
    <div className="p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="kicker">Experience</p>
          <h1 className="display-lg mt-2">Where the work came from.</h1>
        </div>
        <Link href="/resume" className="btn-ghost shrink-0 text-[12px]">
          Résumé ↗
        </Link>
      </div>

      <ol className="mt-5">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.organization}`}
            className="border-t border-[var(--os-border)] py-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-[13.5px] font-medium text-[var(--os-text)]">
                {item.role}
              </p>
              <span className="meta shrink-0">{item.date}</span>
            </div>
            <p className="meta mt-0.5">{item.organization}</p>
            <p className="body-copy mt-1.5 max-w-[56ch] text-[12.5px]">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
