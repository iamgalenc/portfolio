"use client";

import Link from "next/link";
import MeshViewport from "@/components/desktop/MeshViewport";
import { profile } from "@/lib/data";

export default function AboutApp() {
  return (
    <div className="desk-about pane">
      <h2>About.</h2>
      <div className="bio-layout">
        <MeshViewport />
        <p>I’m Galen Centrino. I study data science at Universitas Brawijaya, build computer vision tools and edit video in Malang.</p>
      </div>
      <div className="bio-tags">
        {["Data Science", "Computer Vision", "Visualization", "Motion Design", "Video Editing", "Running"].map(skill => <span key={skill}>{skill}</span>)}
      </div>
      <details className="bio-more">
        <summary>More about me</summary>
        <Link href="/resume">Read my CV</Link>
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
      </details>
    </div>
  );
}
