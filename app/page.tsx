import Image from "next/image";
import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";
import TechPlate from "@/components/site/TechPlate";
import {
  archive,
  counts,
  laboratory,
  profile,
  socials,
  selectedWork,
  videoWorks,
} from "@/lib/data";

export const metadata = {
  title: "Data, systems & visual experiments",
  description: profile.shortIntro,
};

const FEATURED_VIDEO_COUNT = 8;

export default function Home() {
  return (
    <SiteShell>
      {/* ------------------------------------------------------------ *
       * HERO
       * ------------------------------------------------------------ */}
      <section className="border-b border-[var(--os-border)]">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 pb-14 pt-12 lg:grid-cols-[1fr_300px] lg:gap-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div>
            <p className="kicker">
              Data science · Computer vision · Moving image
            </p>

            <h1 className="display-hero mt-5 max-w-[20ch]">
              {profile.headline}
            </h1>

            <p className="lede mt-6 max-w-[54ch]">{profile.shortIntro}</p>

            <p className="body-copy mt-4 max-w-[54ch]">{profile.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#work" className="btn">
                Selected work
              </Link>
              <a href={profile.emailUrl} className="btn-ghost">
                {profile.email}
              </a>
              <Link
                href="/workspace"
                className="btn-quiet ml-1 hover:text-[var(--os-text)]"
              >
                Or open the workspace →
              </Link>
            </div>
          </div>

          <aside className="lg:pt-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--os-border)] bg-[var(--os-surface-2)]">
              <Image
                src={profile.avatar}
                alt={`${profile.shortName} — portrait`}
                fill
                sizes="(max-width: 1024px) 100vw, 300px"
                priority
                className="object-cover"
              />
            </div>

            <dl className="mt-5 divide-y divide-[var(--os-border)] border-y border-[var(--os-border)]">
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="meta">Based in</dt>
                <dd className="text-[13px] text-[var(--os-text)]">
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="meta">Studying</dt>
                <dd className="text-right text-[13px] text-[var(--os-text)]">
                  {profile.degree}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="meta">Status</dt>
                <dd className="text-right text-[13px] text-[var(--os-text)]">
                  {profile.status}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="meta">Languages</dt>
                <dd className="text-right text-[13px] text-[var(--os-text)]">
                  {profile.languages.map((l) => l.lang).join(" · ")}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* ------------------------------------------------------------ *
       * CURRENTLY
       * ------------------------------------------------------------ */}
      <section className="border-b border-[var(--os-border)]">
        <div className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="kicker">Currently working on</h2>
            <p className="meta text-[var(--os-faint)]">
              Updated {profile.year} · {profile.locationShort}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 md:gap-10">
            {profile.now.map((item, i) => (
              <div key={item.label} className="flex gap-4">
                <span className="meta pt-1 text-[var(--os-faint)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="kicker">{item.label}</p>
                  <p className="mt-1.5 text-[14px] text-[var(--os-text)]">
                    {item.value}
                  </p>
                  <p className="body-copy mt-1 text-[13px]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ *
       * SELECTED WORK
       * ------------------------------------------------------------ */}
      <section id="work" className="scroll-mt-16 border-b border-[var(--os-border)]">
        <div className="mx-auto max-w-[1180px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--os-border)] pb-4">
            <h2 className="display-xl">Selected work</h2>
            <p className="meta">
              {counts.selected} projects · 2025–2026
            </p>
          </div>

          <p className="serif-accent mt-6 max-w-[46ch]">
            Projects with a real user, a deadline, or a result I can point at.
          </p>

          <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {selectedWork.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group block"
              >
                <TechPlate
                  label={project.plate?.label ?? project.id}
                  caption={project.plate?.caption}
                  className="aspect-[16/10] w-full transition-colors group-hover:border-[var(--os-border-strong)]"
                />

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <p className="meta">
                    {project.year} · {project.kind}
                  </p>
                  {project.status ? (
                    <span className="meta-strong flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 bg-[var(--os-accent)]"
                        aria-hidden="true"
                      />
                      {project.status}
                    </span>
                  ) : null}
                </div>

                <h3 className="display-lg mt-2 group-hover:text-[var(--os-accent)]">
                  {project.name}
                </h3>

                <p className="body-copy mt-2 max-w-[46ch]">{project.oneLiner}</p>

                {project.role ? (
                  <p className="meta mt-3 text-[var(--os-faint)]">
                    {project.role}
                  </p>
                ) : null}

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ *
       * LABORATORY
       * ------------------------------------------------------------ */}
      <section
        id="laboratory"
        className="scroll-mt-16 border-b border-[var(--os-border)]"
      >
        <div className="mx-auto max-w-[1180px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--os-border)] pb-4">
            <div>
              <h2 className="display-xl">The laboratory</h2>
              <p className="body-copy mt-2 max-w-[52ch] text-[13.5px]">
                Personal builds, usually solving a small annoyance of mine.
              </p>
            </div>
            <p className="meta">{counts.lab} experiments</p>
          </div>

          <ul className="mt-2">
            {laboratory.map((project) => (
              <li key={project.id}>
                <Link
                  href={`/projects/${project.id}`}
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-[var(--os-border)] py-5 transition-colors hover:bg-[var(--os-surface-2)] sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]"
                >
                  <span className="display-md group-hover:text-[var(--os-accent)]">
                    {project.name}
                  </span>
                  <span className="body-copy col-span-2 order-3 text-[13px] sm:order-none sm:col-span-1">
                    {project.oneLiner}
                  </span>
                  <span className="meta justify-self-end text-right">
                    {project.year}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ *
       * MOVING IMAGE
       * ------------------------------------------------------------ */}
      <section id="video" className="scroll-mt-16 border-b border-[var(--os-border)]">
        <div className="mx-auto max-w-[1180px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--os-border)] pb-4">
            <div>
              <h2 className="display-xl">Moving image</h2>
              <p className="body-copy mt-2 max-w-[52ch] text-[13.5px]">
                Editing and shooting for clinics, university departments and
                event organisers — the other half of what I do.
              </p>
            </div>
            <p className="meta">{counts.videos} works · 2021–2026</p>
          </div>

          <ul className="mt-2">
            {videoWorks.slice(0, FEATURED_VIDEO_COUNT).map((video) => (
              <li key={video.id}>
                <a
                  href={video.link ?? "#contact"}
                  target={video.link ? "_blank" : undefined}
                  rel={video.link ? "noreferrer" : undefined}
                  className="group grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-b border-[var(--os-border)] py-4 transition-colors hover:bg-[var(--os-surface-2)] sm:grid-cols-[64px_minmax(0,1.6fr)_minmax(0,1fr)_auto]"
                >
                  <span className="meta">{video.year}</span>
                  <span className="display-md group-hover:text-[var(--os-accent)]">
                    {video.title}
                  </span>
                  <span className="body-copy col-span-2 text-[13px] sm:col-span-1">
                    {video.client}
                  </span>
                  <span className="meta hidden justify-self-end sm:block">
                    {video.category}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <details className="mt-6">
            <summary className="btn-quiet cursor-pointer list-none text-[12px] hover:text-[var(--os-text)]">
              Show all {counts.videos} works
            </summary>
            <ul className="mt-2">
              {videoWorks.slice(FEATURED_VIDEO_COUNT).map((video) => (
                <li key={video.id}>
                  <a
                    href={video.link ?? "#contact"}
                    target={video.link ? "_blank" : undefined}
                    rel={video.link ? "noreferrer" : undefined}
                    className="group grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-b border-[var(--os-border)] py-3.5 transition-colors hover:bg-[var(--os-surface-2)] sm:grid-cols-[64px_minmax(0,1.6fr)_minmax(0,1fr)_auto]"
                  >
                    <span className="meta">{video.year}</span>
                    <span className="text-[14px] text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                      {video.title}
                    </span>
                    <span className="body-copy col-span-2 text-[12.5px] sm:col-span-1">
                      {video.client}
                    </span>
                    <span className="meta hidden justify-self-end sm:block">
                      {video.category}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      {/* ------------------------------------------------------------ *
       * ARCHIVE
       * ------------------------------------------------------------ */}
      <section id="archive" className="scroll-mt-16 border-b border-[var(--os-border)]">
        <div className="mx-auto max-w-[1180px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--os-border)] pb-4">
            <div>
              <h2 className="display-xl">Archive</h2>
              <p className="body-copy mt-2 max-w-[52ch] text-[13.5px]">
                Course notebooks, kept because the failures in them are still
                the useful part.
              </p>
            </div>
            <p className="meta">{counts.archive} notebooks</p>
          </div>

          <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {archive.map((entry) => (
              <div
                key={entry.id}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--os-border)] pb-3"
              >
                <div>
                  <p className="text-[14px] text-[var(--os-text)]">
                    {entry.name}
                  </p>
                  <p className="body-copy mt-1 text-[12.5px]">
                    {entry.oneLiner}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="meta">{entry.year}</p>
                  {entry.links?.length ? (
                    <a
                      href={entry.links[0].href}
                      target="_blank"
                      rel="noreferrer"
                      className="meta text-[var(--os-accent)] hover:underline"
                    >
                      open ↗
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ *
       * CONTACT
       * ------------------------------------------------------------ */}
      <section id="contact" className="scroll-mt-16">
        <div className="mx-auto max-w-[1180px] px-5 py-14 lg:px-8 lg:py-20">
          <p className="kicker">Contact</p>
          <h2 className="display-xl mt-3 max-w-[24ch]">
            Working on something that needs a second pair of hands?
          </h2>
          <p className="body-copy mt-4 max-w-[54ch]">
            I take on a small number of freelance edits and data projects each
            semester, alongside coursework and research. Email is the fastest
            way to reach me.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.emailUrl} className="btn">
              {profile.email}
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              LinkedIn
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              GitHub
            </a>
          </div>

          <dl className="mt-12 grid gap-x-10 gap-y-3 border-t border-[var(--os-border)] pt-6 sm:grid-cols-2">
            {socials.map((s) => (
              <div
                key={s.label}
                className="flex items-baseline justify-between gap-4"
              >
                <dt className="meta">{s.label}</dt>
                <dd className="truncate text-[13px] text-[var(--os-body)]">
                  {s.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

    </SiteShell>
  );
}

