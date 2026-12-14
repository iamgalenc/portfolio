"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FileText, Folder, Video, WorkFolder, SquareTerminal, NotebookPen, FileUser } from "@/components/DotIcons";
import { useOS } from "@/lib/os-context";
import { profile } from "@/lib/data";
import Wallpaper from "./Wallpaper";
import TopBar from "./TopBar";
import Dock from "./Dock";
import BootScreen, { bootSessionKey } from "./BootScreen";
import ContextMenu from "./ContextMenu";
import CommandPalette from "./CommandPalette";
import Window from "@/components/window/Window";
import "./desktop.css";
import "./workspace.css";

export default function Desktop() {
  const { windows, settings, openApp, isMobile, arrangeDesktop } = useOS();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const [booting, setBooting] = useState(true);
  const [arriving, setArriving] = useState(false);
  const reveal = useCallback(() => setArriving(true), []);
  const ready = useCallback(() => {
    try { sessionStorage.setItem(bootSessionKey, "1"); } catch {}
    setBooting(false);
  }, []);

  useEffect(() => {
    const hash = location.hash;
    if (["#work", "#laboratory", "#archive", "#contact", "#video"].includes(hash)) {
      location.replace("/portfolio" + hash);
    }
  }, []);

  const expanded = isMobile && windows.some(win => !win.minimized && (win.maximized || !win.arranged));
  return (
    <div className={`os-shell machine workspace wallpaper-${settings.wallpaper}`} data-reduced-motion={settings.reducedMotion}>
      <div className="machine-body" inert={booting} data-arriving={arriving && !settings.reducedMotion}
        onAnimationEnd={event => {
          if (event.animationName === "dock-arrival") setArriving(false);
        }}>
        <TopBar />
        <main id="main" tabIndex={-1} className="work-area" data-compact={isMobile} data-expanded={expanded}
          onContextMenu={event => {
            if ((event.target as Element).closest("a, input, textarea, [role=dialog]")) return;
            event.preventDefault();
            setMenu({ x:event.clientX, y:event.clientY });
          }}>
          <h1 className="sr-only">Galen Centrino’s centrinOS desktop</h1>
          {settings.showWidgets && settings.wallpaper !== "solid" && <Wallpaper />}
          <nav className="desk-files" aria-label="Desktop shortcuts">
            <button onClick={() => openApp("projects")}><WorkFolder />work/</button>
            <button onClick={() => openApp("files")}><Folder />files/</button>
            <button onClick={() => openApp("videos")}><Video />video/</button>
            <Link href="/portfolio"><FileText />readme.txt</Link>
            <button onClick={() => openApp("terminal")}><SquareTerminal />terminal</button>
            <button onClick={() => openApp("notes")}><NotebookPen />notes.txt</button>
            <Link href="/resume"><FileUser />résumé</Link>
          </nav>
          {windows.every(win => win.minimized) && <button className="desk-return" onClick={arrangeDesktop}>Restore desktop layout</button>}
          <div className="window-layer">
            <AnimatePresence>
              {(!booting || arriving) && windows.map(win => <Window key={win.id} win={win} />)}
            </AnimatePresence>
          </div>
          <AnimatePresence>{menu && <ContextMenu {...menu} onClose={() => setMenu(null)}/>}</AnimatePresence>
        </main>
        <footer className="desk-footer">
          <Dock />
          <span>{profile.year} / Portfolio</span>
        </footer>
        <CommandPalette />
      </div>
      {booting && <BootScreen reduced={settings.reducedMotion} onReveal={reveal} onReady={ready}/>}
      <noscript><a href="/portfolio" className="noscript-reading">Read Galen’s portfolio</a></noscript>
    </div>
  );
}
