"use client";

import Link from "next/link";
import Image from "next/image";
import { useOS } from "@/lib/os-context";
import { profile } from "@/lib/data";

export default function AboutApp() {
  const { windows, toggleMaximize } = useOS();
  const win = windows.find(item => item.app === "about");
  return (
    <div className="desk-about pane">
      <header>
        <h2>About.</h2>
        <button aria-expanded={win?.maximized} onClick={() => win && toggleMaximize(win.id)}>
          {win?.maximized ? "Back to overview" : "More about me"}
        </button>
      </header>
      <div className="bio-layout">
        <Image src={profile.avatar} width={360} height={360} alt={profile.shortName} priority />
        <div>
          <h3>{profile.shortName}</h3>
          <p>I study data science at Universitas Brawijaya and edit videos in Malang. I also run and build electronics.</p>
        </div>
      </div>
      <div className="bio-tags">
        {["Computer Vision", "Video Editing", "Electronics", "Data Visualization", "Motion Design", "Running"].map(skill => <span key={skill}>{skill}</span>)}
      </div>
      {win?.maximized && <div className="bio-more">
        <nav><Link href="/resume">Read my CV</Link><Link href="/portfolio#video">Video credits</Link></nav>
        <h2>What I’m up to</h2>
        {profile.now.map(item => <p key={item.label}><strong>{item.value}.</strong> {item.detail}</p>)}
        <h2>How I work</h2>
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
            tool that survives a redesign.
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
      </div>}
    </div>
  );
}
