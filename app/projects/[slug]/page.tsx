import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, HardDrive } from "lucide-react";
import { profile, projectBySlug, projects, projectTiers } from "@/lib/data";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  return project ? { title: project.name, description: project.oneLiner } : { title: "Not found" };
}

export default async function ProjectPage({ params }: PageProps) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();

  const index = projects.findIndex(entry => entry.id === project.id);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const properties = [
    ["Directory", projectTiers.find(tier => tier.id === project.tier)?.label],
    ["Year", project.year],
    ["Type", project.kind],
    ["Role", project.role],
    ["Status", project.status],
    ["Tools", project.stack.join(", ")],
  ];

  return (
    <article className="project-file">
      <nav className="file-location" aria-label="File path">
        <HardDrive size={15} aria-hidden="true" />
        <Link href="/">/home/galen</Link>
        <span aria-hidden="true">/</span>
        <Link href="/projects">projects</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.id}</span>
      </nav>
      <header className="file-heading">
        <h1>{project.name}<span className="file-cursor" aria-hidden="true" /></h1>
        <p>{project.oneLiner}</p>
      </header>
      <div className="notebook-layout">
        <div className="notebook-page">
          <div className="catalog-title"><FileText size={16} /> Project notes</div>
          <div className="notebook-prose">
            {project.image && <Image src={project.image} alt={project.name} width={900} height={560} className="notebook-image" />}
            {project.story && <section><h2>Why I built it</h2><p>{project.story}</p></section>}
            {project.detail && <section><h2>How it works</h2><p>{project.detail}</p></section>}
            <a className="file-link" href={profile.emailUrl}>Ask me about this project</a>
          </div>
        </div>
        <aside className="notebook-inspector">
          <h2>File properties</h2>
          <dl>
            {properties.map(([label, value]) => value && (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          {Boolean(project.links?.length) && (
            <div className="notebook-links">
              <h2>Links</h2>
              {project.links?.map(link => (
                <a className="file-link" key={link.href} href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}>
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </aside>
      </div>
      <nav className="file-neighbors" aria-label="Project navigation">
        {previous && <Link href={`/projects/${previous.id}`}><small>Previous file</small>{previous.name}</Link>}
        {next && <Link className="next-file" href={`/projects/${next.id}`}><small>Next file</small>{next.name}</Link>}
      </nav>
    </article>
  );
}
