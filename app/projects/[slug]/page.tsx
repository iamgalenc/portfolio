import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site/SiteShell";
import TechPlate from "@/components/site/TechPlate";
import { projectBySlug, projects } from "@/lib/data";

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.id }));
}

export const dynamicParams = false;

export function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = projectBySlug(slug);
    if (!project) return { title: "Not found" };
    return {
      title: project.name,
      description: project.oneLiner,
    };
  });
}

const TIER_LABEL: Record<string, string> = {
  selected: "Selected work",
  lab: "Laboratory",
  archive: "Archive",
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[index + 1];
  const previous = projects[index - 1];

  return (
    <SiteShell>
      <article>
        <div className="mx-auto max-w-[1180px] px-5 pt-10 lg:px-8 lg:pt-14">
          <Link
            href="/portfolio#work"
            className="meta transition-colors hover:text-[var(--os-text)]"
          >
            ← All work
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
            <div>
              <p className="kicker">
                {TIER_LABEL[project.tier]} · {project.year} · {project.kind}
              </p>

              <h1 className="display-hero mt-4 max-w-[22ch]">
                {project.name}
              </h1>

              <p className="lede mt-5 max-w-[46ch]">{project.oneLiner}</p>

              {project.status ? (
                <p className="meta-strong mt-5 flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 bg-[var(--os-accent)]"
                    aria-hidden="true"
                  />
                  {project.status}
                </p>
              ) : null}
            </div>

            <div className="lg:pt-2">
              {project.image ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--os-border)]">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <TechPlate
                  label={project.plate?.label ?? project.id}
                  caption={project.plate?.caption}
                  ratio={16 / 10}
                  tone="accent"
                  className="aspect-[16/10] w-full"
                />
              )}

              <dl className="mt-5 divide-y divide-[var(--os-border)] border-y border-[var(--os-border)]">
                {project.role ? (
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="meta">Role</dt>
                    <dd className="text-right text-[13px] text-[var(--os-text)]">
                      {project.role}
                    </dd>
                  </div>
                ) : null}
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="meta">Year</dt>
                  <dd className="text-right text-[13px] text-[var(--os-text)]">
                    {project.year}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="meta">Stack</dt>
                  <dd className="text-right text-[13px] text-[var(--os-text)]">
                    {project.stack.join(" · ")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="mx-auto max-w-[1180px] px-5 py-12 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
            <div className="max-w-[62ch] space-y-5">
              {project.story ? (
                <>
                  <p className="kicker">Why I built it</p>
                  <p className="body-copy-lg">{project.story}</p>
                </>
              ) : null}

              {project.detail ? (
                <>
                  <p className="kicker pt-4">How it works</p>
                  <p className="body-copy-lg">{project.detail}</p>
                </>
              ) : null}
            </div>

            <aside className="space-y-6">
              <div>
                <p className="kicker">Tools</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.links?.length ? (
                <div>
                  <p className="kicker">Links</p>
                  <ul className="mt-3 space-y-2">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target={
                            link.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            link.href.startsWith("http")
                              ? "noreferrer"
                              : undefined
                          }
                          className="link-underline text-[13.5px]"
                        >
                          {link.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="border-t border-[var(--os-border)] pt-4">
                <p className="body-copy text-[12.5px]">
                  Want the longer version, or the notebook?{" "}
                  <Link href="/portfolio#contact" className="link-underline">
                    Ask me for it
                  </Link>
                  .
                </p>
              </div>
            </aside>
          </div>
        </div>

        {/* PREV / NEXT */}
        <nav
          aria-label="Project navigation"
          className="border-t border-[var(--os-border)]"
        >
          <div className="mx-auto grid max-w-[1180px] gap-6 px-5 py-8 sm:grid-cols-2 lg:px-8">
            {previous ? (
              <Link href={`/projects/${previous.id}`} className="group">
                <span className="kicker">Previous</span>
                <span className="mt-1 block text-[14px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                  ← {previous.name}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {next ? (
              <Link
                href={`/projects/${next.id}`}
                className="group sm:text-right"
              >
                <span className="kicker">Next</span>
                <span className="mt-1 block text-[14px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                  {next.name} →
                </span>
              </Link>
            ) : null}
          </div>
        </nav>
      </article>
    </SiteShell>
  );
}
