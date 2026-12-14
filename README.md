# centrinOS — portfolio

Personal portfolio for Aryasatya Maheswara Galen Centrino. Two ways in:

- **`/`** — a document-first site: introduction, selected work, laboratory,
  moving image, archive, contact. Conventional navigation, prints cleanly, works
  without JavaScript.
- **`/workspace`** — the centrinOS desktop: draggable windows, a dock, a command
  palette and a shell over the same content layer.

Also generated as static HTML:

- `/projects/<id>` — one page per project (14 projects)
- `/resume` — printable résumé

Built with Next.js (static export), React, TypeScript, Tailwind CSS, Motion and
custom dot-matrix SVG icons. The interface uses Instrument Sans and DM Mono.

## Getting started

Node.js 18.17+.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm run resume:pdf  # after editing the resume, regenerate the PDF from ./out with Chrome
```

After changing the résumé, build first and run `npm run resume:pdf`. It writes `public/Galen-Centrino-Resume.pdf` and updates the local export. Set `CHROME_PATH` if Chrome is installed outside its default location. Commit the updated PDF alongside the content.

## Structure

```
app/
  page.tsx            document home
  workspace/page.tsx  desktop experience
  projects/[slug]/    generated project pages
  resume/             printable résumé
  globals.css         design tokens + type roles
components/
  site/               SiteShell, TechPlate, PrintButton
  desktop/            window manager chrome, dock, palette
  window/             draggable window frame
  apps/               window contents (one per app)
lib/
  data.ts             the whole content layer
  os-context.tsx      window manager + settings state
  apps.tsx            app registry
```

## Content

Everything lives in `lib/data.ts`: profile, projects (three tiers), video work,
experience, skills, certifications, awards and social links. Project entries take
an optional `image` — drop a screenshot at `public/images/projects/<id>.jpg` and
set the field; otherwise a generated technical plate (`components/site/TechPlate`)
is drawn from the project's label.

## Design notes

Three typefaces with separate jobs: Instrument Sans for anything readable, DM
Mono for technical metadata only, Instrument Serif for editorial accents.
Uppercase is reserved for metadata labels. Windows are functional chrome, not the
subject of the page.
