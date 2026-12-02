"use client";

import { skills } from "@/lib/data";

export default function SkillsApp() {
  const groups = Object.entries(skills);

  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">Skills</p>
      <h1 className="display-lg mt-2">What I actually use.</h1>
      <p className="body-copy mt-2 max-w-[48ch]">
        Trimmed to the tools I could defend in an interview. Everything here has
        been used in a project on this site, not just a course.
      </p>

      <div className="mt-6 space-y-5">
        {groups.map(([group, items]) => (
          <section key={group}>
            <h2 className="kicker border-b border-[var(--os-border)] pb-1.5">
              {group}
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
