import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import { awards, certifications, experience, profile, selectedWork, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Experience, education and skills of Aryasatya Maheswara Galen Centrino.",
};

export default function ResumePage() {
  return (
    <SiteShell page="Résumé" tools={
      <a className="document-print" href="/Galen-Centrino-Resume.pdf" download>Download PDF</a>
    }>
      <article className="cv-sheet">
        <header className="cv-header">
          <h1>{profile.name}</h1>
          <p>{profile.role} and video editor</p>
          <address>
            <span>{profile.location}</span>
            <a href={profile.emailUrl}>{profile.email}</a>
            <a href={profile.githubUrl}>{profile.github}</a>
            <a href={profile.linkedinUrl}>LinkedIn</a>
          </address>
        </header>
        <p className="cv-summary">I study data science at Universitas Brawijaya. My work spans text classification, district-level sentiment mapping, data warehousing and running analytics. I’ve also edited videos professionally since 2024.</p>
        <div className="cv-columns">
          <div>
            <section>
              <h2>Experience</h2>
              {experience.map(item => (
                <div className="cv-entry" key={item.role + item.organization}>
                  <p className="cv-date">{item.date}</p>
                  <h3>{item.role}</h3>
                  <p className="cv-employer">{item.organization}</p>
                  <p>{item.detail}</p>
                </div>
              ))}
            </section>
            <section className="cv-projects">
              <h2>Selected projects</h2>
              {selectedWork.map(project => (
                <div className="cv-entry" key={project.id}>
                  <p className="cv-date">{project.year}</p>
                  <h3>{project.name}</h3>
                  <p>{project.oneLiner}</p>
                  <small>{project.stack.join(", ")}</small>
                </div>
              ))}
            </section>
          </div>
          <div>
            <section><h2>Education</h2><h3>{profile.university}</h3><p>{profile.degree}</p>
              <p>Coursework in statistics, machine learning, data warehousing and computer systems.</p></section>
            <section className="cv-skills"><h2>Skills</h2>
              {Object.entries(skills).map(([group, items]) => <div className="cv-item" key={group}><h3>{group}</h3><p>{items.join(", ")}</p></div>)}
            </section>
            <section className="cv-certs"><h2>Certifications</h2>
              {certifications.map(cert => <div className="cv-item" key={cert.name}><h3>{cert.name}</h3><small>{[cert.issuer, cert.year].filter(Boolean).join(", ")}</small></div>)}
            </section>
            <section className="cv-awards"><h2>Awards</h2>
              {awards.map(award => <div className="cv-item" key={award.title}><h3>{award.title}</h3><small>{award.event}</small></div>)}
            </section>
            <section><h2>Languages</h2>
              <dl>{profile.languages.map(item => <div className="cv-language" key={item.lang}><dt>{item.lang}</dt><dd>{item.proficiency}</dd></div>)}</dl>
            </section>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
