# Portfolio Review — centrinOS V2

## User request

[GitHub repository](https://github.com/iamgalenc/portfolio)

> I want to improve my portfolio, it still looks too AI?

## Assistant response

Your portfolio has a good underlying concept. I would **keep the Linux desktop environment but move away from the simulated OS aesthetic toward a more personal, functional digital workspace.**

The repository review covered its README and `lib/data.ts`. The portfolio implements draggable windows, a terminal, a file manager, a system monitor, desktop settings, and several portfolio applications using Next.js, React, TypeScript, Tailwind CSS, and Motion.

The problem is not necessarily the concept itself. It's how the concept is executed, how the content is written, and whether the interface reflects your personality rather than resembling a generated developer portfolio template.

## 1. What makes your portfolio feel AI-generated?

| Element | Problem | Suggested improvement |
|---|---|---|
| Project descriptions | Generic, polished corporate language | Personal, technically specific writing |
| Desktop simulation | Too many features competing for attention | Prioritize functional applications |
| Project presentation | Repetitive problem–solution–result structure | Individual project case studies |
| Technology labels | Excessive technology keywords | Show only relevant technologies |
| Personal branding | Broad professional statements | Specific interests and experiences |
| Navigation | Potentially too much interaction to access information | Make important information immediately accessible |

Your combination of data science, video editing, hardware tinkering, and running is actually a stronger personal identity than the usual AI-generated developer persona. The website should reflect that.

## 2. Visual design direction

Your current `globals.css` uses a brutalist design system with monochrome surfaces, hard shadows, sharp corners, uppercase labels, and globally enforced monospace typography. It also includes Matrix, Amber CRT, Neo Acid, and Cobalt themes.

The issue is that almost every element is designed to express the same aesthetic. This reduces visual hierarchy.

I would combine three design directions instead:

- **Swiss editorial:** Strong typography, whitespace, photography and asymmetric composition.
- **Linux workspace:** Functional windows, understated controls and practical navigation.
- **Industrial design:** Technical details, purposeful labels and distinctive visual identity.

The resulting aesthetic should feel like a personal workstation designed by someone who understands both engineering and graphic design.

### Proposed design system — centrinOS V2

| Token | Hex |
|---|---|
| Canvas | `#141414` |
| Surface | `#202020` |
| Border | `#414141` |
| Text | `#E9E7E2` |
| Accent | `#D5E64C` |

**Galen Centrino.**

*Data, systems & visual experiments.*

`MALANG, ID / 2026`

| Font | Role |
|---|---|
| Instrument Sans | Primary typography |
| DM Mono | Technical metadata |
| Instrument Serif | Editorial accents |

You already have these three font families in your CSS. Rather than introducing new fonts, I would use them more intentionally and remove the global monospace enforcement.

## 3. Redesign the homepage

Instead of making visitors figure out how to navigate an operating system, open a workspace containing your most important information by default.

### Conceptual layout

```text
centrinOS     Workspace                           19:47
┌─ ~/galen/home ───────────────────────────────────────┐
│ PERSONAL WORKSPACE / EST. 2026                       │
│                                                      │
│ Galen Centrino.                                      │
│ Data science student. Video editor.                  │
│ Occasionally building things I don't need.           │
│ Based in Malang, Indonesia.                          │
│                                                      │
│ [Selected work]  [Résumé]                            │
│ ──────────────────────────────────────────────────── │
│ Selected work                            2025–2026   │
│ [Project image]          [Project image]             │
│ Geo Text Mining          bikecomp                    │
│ NLP / Geospatial         Personal experiment         │
│ analytics                                            │
│ ──────────────────────────────────────────────────── │
│ CURRENTLY WORKING ON       Research / Computer Vision│
└──────────────────────────────────────────────────────┘
 Home  Files  Terminal  Creative  Profile  Settings
```

*Conceptual layout, not a screenshot of your existing portfolio. Images are placeholders for your actual project documentation.*

The desktop environment remains, but it becomes the navigation system rather than the main attraction.

## 4. Rewrite the AI-sounding content

This is probably the highest-impact improvement relative to the effort required.

Your current introduction contains phrases such as *solid foundation* and *intersection between technology, creativity, and problem-solving*. These are common in generated professional biographies and communicate very little about you specifically.

I would replace the introduction with something like:

> I'm a data science student at Universitas Brawijaya, currently working on computer vision and machine learning projects. Outside university, I edit videos, run, and experiment with hardware and software.

It sounds more natural because it describes what you actually do rather than trying to market your personality.

The same applies to projects.

### Before — corporate style

**bikecomp**

A lightweight cycling solution that transforms unused smartphones into functional cycling devices through real-time GPS data visualization.

### After — personal style

**bikecomp**

I wanted a bike computer without buying one, so I built a browser-based GPS tracker for an old Android phone. It calculates speed and distance locally.

JavaScript / Geolocation API / PWA

[Source code](https://github.com/iamgalenc/bikecomp) · [Live demo](https://iamgalenc.github.io/bikecomp/)

The second version provides motivation, technical information, and personality without unnecessary marketing.

## 5. Curate projects instead of displaying everything equally

Your repository contains 13 technical projects. Some are considerably more distinctive than others.

I would organize them into three categories.

### Selected work

Geo Text Mining, echelon, RunThing, and your ongoing chicken freshness research.

Demonstrates your data science and engineering capabilities.

### The laboratory

bikecomp, nanomon, tokoscrapper, and other personal experiments.

Demonstrates curiosity, independent learning and personality.

### Creative archive

Video editing, filmmaking, graphic design and photography.

Demonstrates your creative background.

Your basic classification, regression, and clustering notebooks can remain accessible through an archive. They do not necessarily need the same prominence as your more original projects.

For each featured project, use actual screenshots, photographs, architecture diagrams, documented results, and explanations of technical decisions. These are much more convincing than decorative icons or technology badges.

## 6. Features I would retain and change

| Feature | Decision |
|---|---|
| Draggable windows | Keep |
| Terminal | Keep as an optional interaction |
| Desktop dock | Simplify |
| File manager | Repurpose as a project archive |
| System monitor | Make optional or use real browser diagnostics |
| Settings | Simplify |
| Multiple neon themes | Move to optional settings |
| Desktop wallpaper | Use your own photography |
| Welcome screen | Remove as a compulsory step |
| Technology badges | Reduce significantly |
| Mobile interface | Use conventional page navigation |
| Uppercase labels | Reserve for technical metadata |
| Hard shadows | Use selectively |

I would also introduce direct URLs such as `/projects/bikecomp` so that recruiters can visit individual projects without navigating the simulated desktop.

## 7. Design references

| Reference | What to study |
|---|---|
| [DOSNOVENTA](https://dosnoventabikes.com/) | Typography, photographic composition and whitespace |
| [Teenage Engineering](https://teenage.engineering/) | How technical products communicate personality without unnecessary decoration |
| [Are.na](https://www.are.na/) | Content-first layouts and understated interfaces |
| [Linear](https://linear.app/) | Spacing, interaction consistency and interface hierarchy |

## 8. Implementation priorities

| Priority | Modification | Effort | Impact |
|---|---|---|---|
| P0 | Rewrite `lib/data.ts` | Low | Very high |
| P0 | Refactor typography in `globals.css` | Low | High |
| P1 | Redesign default workspace | Medium | Very high |
| P1 | Add real project images | Medium | Very high |
| P1 | Curate featured projects | Low | High |
| P2 | Simplify OS components | Medium | High |
| P2 | Add direct project routes | Medium | High |
| P3 | Redesign mobile experience | Medium | High |

There is no need to rewrite your entire Next.js application. The existing architecture is sufficient as a starting point.

**My recommended direction for centrinOS V2 is a Swiss-industrial personal workspace, not a hacker-themed portfolio.** Retain the operating system interaction, but make the content editorial, personal, technically credible, and easy to access.

One limitation of this review: I could inspect the repository, project data and global styles, but could not verify a rendered live deployment or all individual components. The visual recommendations are therefore based on the available source code rather than a complete browser-based UX audit.

---

Export note: Interactive visual components were converted into Markdown tables, text descriptions and a plain-text wireframe. Reference image previews and chat-specific citation widgets are not embedded.
