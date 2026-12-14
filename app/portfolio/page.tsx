import Link from "next/link";
import Image from "next/image";
import SiteShell from "@/components/site/SiteShell";
import { archive, laboratory, profile, selectedWork, socials, videoWorks, type Project, type VideoWork } from "@/lib/data";

export const metadata = { title: "Reading view", description: profile.shortIntro };

const chapters = [
  ["profile", "Profile"], ["now", "Currently"], ["work", "Selected work"],
  ["laboratory", "Laboratory"], ["video", "Moving image"], ["archive", "Archive"], ["contact", "Contact"],
];

function ProjectList({ items }: { items: Project[] }) {
  return <ul className="reader-list">{items.map(project => (
    <li key={project.id}>
      <div><Link href={`/projects/${project.id}`}>{project.name}</Link><small>{project.year}</small></div>
      <p>{project.oneLiner}</p>
    </li>
  ))}</ul>;
}

function Credits({ works }: { works: VideoWork[] }) {
  return <ul className="reader-list">{works.map(work => (
    <li key={work.id}><div>
      {work.link ? <a href={work.link} target="_blank" rel="noreferrer">{work.title}</a> : <strong>{work.title}</strong>}
      <small>{work.year}</small>
    </div><p>{work.client} / {work.role}</p></li>
  ))}</ul>;
}

export default function ReadingView() {
  return (
    <SiteShell page="Reading view">
      <div className="reader-layout">
        <nav className="reader-index" aria-label="Contents">
          <h2>Contents</h2>
          {chapters.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          <Link href="/resume">Résumé</Link>
        </nav>
        <article className="reader-text">
          <header id="profile" className="reader-profile">
            <Image src={profile.avatar} alt={profile.shortName} width={100} height={120} priority />
            <div><h1>{profile.shortName}</h1><p>{profile.location}</p></div>
          </header>
          <p className="reader-intro">{profile.intro}</p>
          <p>{profile.degree}, {profile.university}. {profile.status}.</p>
          <section id="now"><h2>Currently</h2>{profile.now.map(item => <p key={item.label}><strong>{item.value}.</strong> {item.detail}</p>)}</section>
          <section id="work"><h2>Selected work</h2><ProjectList items={selectedWork} /></section>
          <section id="laboratory"><h2>Laboratory</h2><ProjectList items={laboratory} /></section>
          <section id="video"><h2>Moving image</h2><Credits works={videoWorks.slice(0, 8)} />
            {videoWorks.length > 8 && <details><summary>More editing credits ({videoWorks.length - 8})</summary><Credits works={videoWorks.slice(8)} /></details>}
          </section>
          <section id="archive"><h2>Archive</h2><ProjectList items={archive} /></section>
          <section id="contact"><h2>Contact</h2><ul className="reader-contacts">{socials.map(social => (
            <li key={social.label}><a href={social.href}>{social.label === "Email" ? profile.email : social.label}</a></li>
          ))}</ul></section>
        </article>
      </div>
    </SiteShell>
  );
}
