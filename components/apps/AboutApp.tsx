"use client";

import Image from "next/image";
import { profile } from "@/lib/data";

export default function AboutApp() {
  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">About</p>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:gap-6">
        <div className="relative h-28 w-24 shrink-0 overflow-hidden border border-[var(--os-border)] sm:h-36 sm:w-28">
          <Image
            src={profile.avatar}
            alt={profile.shortName}
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>

        <div>
          <h1 className="display-lg">{profile.shortName}</h1>
          <p className="body-copy mt-2 max-w-[52ch]">{profile.intro}</p>
        </div>
      </div>

      <h2 className="kicker mt-7 border-b border-[var(--os-border)] pb-2">
        How I work
      </h2>
      <div className="mt-3 space-y-3">
        <p className="body-copy max-w-[56ch]">
          I would rather finish something small than start something impressive.
          Most of the projects here began as an annoyance I had for a week:
          clicking through four news sites, guessing whether a run was too hard,
          not knowing what my CPU was doing while a render crawled.
        </p>
        <p className="body-copy max-w-[56ch]">
          The part I care about is the last ten percent — the part where a model
          becomes a screen someone else can read, or a scraping script becomes a
          tool that survives a redesign. That is usually where the real work is.
        </p>
        <p className="body-copy max-w-[56ch]">
          On the video side the constraints are the same, just faster: a fixed
          deadline, a fixed brand, and no second take.
        </p>
      </div>

      <h2 className="kicker mt-7 border-b border-[var(--os-border)] pb-2">
        Details
      </h2>
      <dl className="mt-1 divide-y divide-[var(--os-border)]">
        {[
          { label: "Studying", value: profile.degree },
          { label: "University", value: profile.university },
          { label: "Based in", value: profile.location },
          { label: "Languages", value: profile.languages.map((l) => `${l.lang} (${l.proficiency})`).join(", ") },
          { label: "Status", value: profile.status },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-6 py-2.5"
          >
            <dt className="meta shrink-0">{row.label}</dt>
            <dd className="text-right text-[12.5px] text-[var(--os-text)]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
