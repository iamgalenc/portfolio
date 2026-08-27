# Portfolio OS

A personal portfolio website that looks and behaves like a Linux desktop operating system.

Built with Next.js, React, TypeScript, Tailwind CSS, Motion, and Lucide React.

## Getting Started

This project requires Node.js (v18.17+ recommended).

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Features

- Desktop environment with top bar, dock, and desktop icons
- Movable, resizable, minimizable, maximizable windows
- Applications: About, Projects, Experience, Skills, Contact, Terminal, File Manager, System Monitor, Settings
- Functional simulated terminal with `help`, `ls`, `cd`, `about`, `projects`, `skills`, `experience`, `contact`, `neofetch`, `clear`
- Right-click desktop context menu
- System settings (wallpaper, UI scale, animation intensity, reduced motion) persisted to localStorage
- Responsive: windows become full-screen on mobile
- Reduced-motion support

## Customization

Edit `lib/data.ts` to update your profile, projects, skills, experience, and contact information.