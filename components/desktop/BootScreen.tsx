"use client";

import { useEffect, useState } from "react";

type Phase = "bios" | "loading" | "welcome" | "handoff";

export const bootSessionKey = "centrinos-startup-v2";

interface BootProps {
  reduced: boolean;
  onReveal: () => void;
  onReady: () => void;
}

export default function BootScreen({ reduced, onReveal, onReady }: BootProps) {
  const [phase, setPhase] = useState<Phase>("bios");

  useEffect(() => {
    let visited = false;
    try { visited = sessionStorage.getItem(bootSessionKey) === "1"; } catch {}
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (visited || reduced || preference.matches) {
      onReady();
      return;
    }

    const timers = [
      window.setTimeout(() => setPhase("loading"), 1850),
      window.setTimeout(() => setPhase("welcome"), 4250),
      window.setTimeout(() => {
        setPhase("handoff");
        onReveal();
      }, 6250),
      window.setTimeout(onReady, 7070),
    ];
    const skip = (event: KeyboardEvent) => {
      if (event.key === "Escape") onReady();
    };
    const motionChanged = () => {
      if (preference.matches) onReady();
    };
    window.addEventListener("keydown", skip);
    preference.addEventListener("change", motionChanged);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      preference.removeEventListener("change", motionChanged);
    };
  }, [onReady, onReveal, reduced]);

  return (
    <div className="boot-console" data-phase={phase} role="dialog" aria-modal="true" aria-label="Starting centrinOS">
      <div className="boot-stage" aria-live="polite">
        {phase === "bios" && (
          <div className="bios-screen">
            <p className="bios-name">centrinOS BIOS</p>
            <p>Boot volume <span>/home/galen</span></p>
            <p>Loading desktop preferences</p>
            <p>Starting the boot loader<span className="bios-cursor" aria-hidden="true">_</span></p>
          </div>
        )}
        {phase === "loading" && (
          <div className="loader-screen">
            <i className="machine-mark" aria-hidden="true" />
            <h2>centrinOS</h2>
            <div className="loader-rail" aria-hidden="true"><i /></div>
            <p>Starting the workspace</p>
          </div>
        )}
        {(phase === "welcome" || phase === "handoff") && (
          <div className="welcome-screen">
            <div className="welcome-stripes" aria-hidden="true"><i /><i /></div>
            <div className="welcome-greeting">
              <h2>Welcome<span aria-hidden="true">_</span></h2>
              <p>/home/galen</p>
            </div>
          </div>
        )}
      </div>
      <button className="boot-skip" onClick={onReady} autoFocus>Skip intro <kbd>Esc</kbd></button>
    </div>
  );
}
