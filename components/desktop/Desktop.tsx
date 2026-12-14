"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { FolderClosed, FileText, Film, Mail, Minus, Plus, PanelLeft, HardDrive, UserRound, NotebookPen } from "lucide-react";
import { useOS } from "@/lib/os-context";
import { profile, projects, videoWorks } from "@/lib/data";
import TopBar from "./TopBar";
import Dock from "./Dock";
import MeshViewport from "./MeshViewport";
import BootScreen, { bootSessionKey } from "./BootScreen";
import ContextMenu from "./ContextMenu";
import CommandPalette from "./CommandPalette";
import Window from "@/components/window/Window";
import "./desktop.css";

const entries = [
  { app: "projects", name: "Projects", meta: projects.length + " projects", icon: FolderClosed },
  { app: "videos", name: "Moving image", meta: videoWorks.length + " works", icon: Film },
  { app: "about", name: "About me", meta: "profile", icon: UserRound },
  { app: "contact", name: "Contact", meta: "address book", icon: Mail },
  { app: "notes", name: "Scratchpad", meta: "text editor", icon: NotebookPen },
] as const;

export default function Desktop() {
  const { windows, settings, openApp, isMobile } = useOS();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const [booting, setBooting] = useState(true);
  const [arriving, setArriving] = useState(false);
  const reveal = useCallback(() => setArriving(true), []);
  const [directoryOpen, setDirectoryOpen] = useState(true);
  const ready = useCallback(() => {
    try { sessionStorage.setItem(bootSessionKey, "1"); } catch {}
    setBooting(false);
  }, []);

  // Preserve bookmarks to sections of the original document.
  useEffect(() => {
    const hash = location.hash;
    if (["#work", "#laboratory", "#archive", "#contact", "#video"].includes(hash)) {
      location.replace("/portfolio" + hash);
    }
  }, []);

  return (
    <div className={`os-shell machine wallpaper-${settings.wallpaper}`} data-reduced-motion={settings.reducedMotion}>
      <div className="machine-body" inert={booting} data-arriving={arriving && !settings.reducedMotion}
        onAnimationEnd={event => {
          if (event.animationName === "dock-arrival") setArriving(false);
        }}>
        <TopBar />
        <main id="main" tabIndex={-1} className="work-area" onContextMenu={e => {
          if ((e.target as Element).closest("a, input, textarea, [role=dialog]")) return;
          e.preventDefault();
          setMenu({ x:e.clientX, y:e.clientY });
        }}>
          <div className="work-scroll">
            <div className="work-surface">
              <div className="desk-mast">
                <div><h1>centrinOS<span className="block-cursor" aria-hidden="true" /></h1>
                <p>Galen Centrino’s workspace for data science and moving image.</p></div>
                <span className="mast-path"><HardDrive size={16}/> /home/galen</span>
              </div>

              <div className="work-layout">
                <MeshViewport visible={!booting && !windows.some(win => !win.minimized && (win.maximized || isMobile))} />
                <aside className="desk-directory">
                  <section className="directory-window">
                    <div className="directory-title"><span><PanelLeft size={15}/> File browser</span>
                      <button aria-expanded={directoryOpen} aria-controls="desktop-directory" onClick={() => setDirectoryOpen(!directoryOpen)} aria-label={directoryOpen ? "Collapse file browser" : "Expand file browser"}>{directoryOpen ? <Minus size={16}/> : <Plus size={16}/>}</button>
                    </div>
                    <div id="desktop-directory" className="directory-fold" aria-hidden={!directoryOpen} inert={!directoryOpen}><div>
                      <div className="directory-path"><HardDrive size={14}/> home <b>/</b> galen <b>/</b></div>
                      {entries.map(({ app, name, meta, icon: Icon }) => <button className="directory-entry" key={app} onClick={() => openApp(app)}>
                        <Icon size={24} strokeWidth={1.45}/><span>{name}</span><small>{meta}</small>
                      </button>)}
                      <Link className="directory-entry" href="/resume"><FileText size={24} strokeWidth={1.45}/><span>Résumé</span><small>document</small></Link>
                    </div></div>
                  </section>
                  {settings.showWidgets && <div className="operator-note">
                    <span className="note-caption">Desk note</span>
                    <p>I’m on the second pass of my bike computer. This time I’m working on making the screen readable in direct sunlight.</p>
                    <Link href="/projects/bikecomp">Open the bikecomp notebook</Link>
                  </div>}
                </aside>
              </div>
              <div className="desk-imprint"><span>{profile.location}</span><span>centrinOS / {profile.year}</span></div>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 z-20">{windows.map(win => <Window key={win.id} win={win}/>)}</div>
          <AnimatePresence>{menu && <ContextMenu {...menu} onClose={() => setMenu(null)}/>}</AnimatePresence>
        </main>
        <Dock />
        <CommandPalette />
      </div>
      {booting && <BootScreen reduced={settings.reducedMotion} onReveal={reveal} onReady={ready}/>}
      <noscript><a href="/portfolio" className="noscript-reading">Read Galen’s portfolio</a></noscript>
    </div>
  );
}
