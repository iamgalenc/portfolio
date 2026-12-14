import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import PrintButton from "@/components/site/PrintButton";
import {
  awards,
  certifications,
  experience,
  profile,
  selectedWork,
  skills,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Experience, skills and education — Aryasatya Maheswara Galen Centrino.",
};

export default function ResumePage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-[900px] px-5 py-12 lg:px-8 lg:py-16">
        {/* HEADER */}
        <header className="border-b border-[var(--os-border)] pb-6">
          <p className="kicker">Résumé · {profile.year}</p>
          <h1 className="display-hero mt-3">{profile.name}</h1>
          <p className="lede mt-3 max-w-[52ch]">{profile.roleLine}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={profile.emailUrl}
              className="meta hover:text-[var(--os-text)]"
            >
              {profile.email}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="meta hover:text-[var(--os-text)]"
            >
              {profile.github}
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="meta hover:text-[var(--os-text)]"
            >
              {profile.linkedin}
            </a>
            <span className="meta">{profile.location}</span>
          </div>

          <div className="mt-6 no-print">
            <PrintButton />
          </div>
        </header>

        {/* SUMMARY */}
        <section className="mt-10">
          <h2 className="kicker">Summary</h2>
          <p className="body-copy-lg mt-3 max-w-[68ch]">
            Final-year data science student at Universitas Brawijaya. I build
            small, finished systems — text classification and district-level
            sentiment mapping for a government office, a dimensional data
            warehouse, a GPX-based running analysis app — and I have been
            editing video professionally since 2024. Comfortable on the
            analysis side and on the interface side.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="mt-10">
          <h2 className="kicker">Experience</h2>
          <ul className="mt-3">
            {experience.map((item) => (
              <li
                key={`${item.role}-${item.organization}`}
                className="grid gap-1 border-t border-[var(--os-border)] py-5 sm:grid-cols-[150px_1fr] sm:gap-8"
              >
                <span className="meta pt-0.5">{item.date}</span>
                <div>
                  <p className="text-[15px] font-medium text-[var(--os-text)]">
                    {item.role}
                  </p>
                  <p className="body-copy text-[13px]">{item.organization}</p>
                  <p className="body-copy mt-2 text-[13.5px]">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* SKILLS */}
        <section className="mt-10">
          <h2 className="kicker">Skills</h2>
          <dl className="mt-3 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="border-t border-[var(--os-border)] pt-3">
                <dt className="meta-strong">{group}</dt>
                <dd className="body-copy mt-1 text-[13px]">
                  {items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* SELECTED PROJECTS */}
        <section className="mt-10">
          <h2 className="kicker">Selected projects</h2>
          <ul className="mt-3">
            {selectedWork.map((project) => (
              <li
                key={project.id}
                className="border-t border-[var(--os-border)] py-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="text-[15px] font-medium text-[var(--os-text)]">
                    {project.name}
                  </p>
                  <span className="meta">{project.year}</span>
                </div>
                <p className="body-copy mt-1 text-[13.5px]">
                  {project.oneLiner}
                </p>
                <p className="meta mt-1.5 text-[var(--os-faint)]">
                  {project.stack.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>
        {/* EDUCATION */}
        <section className="mt-10">
          <h2 className="kicker">Education</h2>
          <div className="mt-3 grid gap-1 border-t border-[var(--os-border)] py-4 sm:grid-cols-[150px_1fr] sm:gap-8">
            <span className="meta pt-0.5">2023 — 2027</span>
            <div>
              <p className="text-[15px] font-medium text-[var(--os-text)]">
                {profile.university}
              </p>
              <p className="body-copy text-[13px]">{profile.degree}</p>
              <p className="body-copy mt-2 text-[13.5px]">
                Coursework in statistics, machine learning, data warehousing
                and computer systems. Teaching assistant for Data Warehousing
                and Computer Systems.
              </p>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & AWARDS */}
        <section className="mt-10 grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="kicker">Certifications</h2>
            <ul className="mt-3 space-y-2">
              {certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="flex items-baseline justify-between gap-4 border-t border-[var(--os-border)] pt-2"
                >
                  <span className="text-[13px] text-[var(--os-body)]">
                    {cert.name}
                  </span>
                  <span className="meta shrink-0">
                    {cert.issuer} · {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="kicker">Awards</h2>
            <ul className="mt-3 space-y-2">
              {awards.map((award) => (
                <li
                  key={award.title}
                  className="flex items-baseline justify-between gap-4 border-t border-[var(--os-border)] pt-2"
                >
                  <span className="text-[13px] text-[var(--os-body)]">
                    {award.title}
                  </span>
                  <span className="meta shrink-0">
                    {award.event} · {award.year}
                  </span>
                </li>
              ))}
            </ul>

            <h2 className="kicker mt-8">Languages</h2>
            <ul className="mt-3 space-y-2">
              {profile.languages.map((lang) => (
                <li
                  key={lang.lang}
                  className="flex items-baseline justify-between gap-4 border-t border-[var(--os-border)] pt-2"
                >
                  <span className="text-[13px] text-[var(--os-body)]">
                    {lang.lang}
                  </span>
                  <span className="meta shrink-0">{lang.proficiency}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <p className="meta mt-12 border-t border-[var(--os-border)] pt-4 text-[var(--os-faint)]">
          Last updated {profile.year} · Full project notes at{" "}
          <a href="/portfolio#work" className="link-underline">
            galencentrino.com
          </a>
        </p>
      </div>
    </SiteShell>
  );
}
