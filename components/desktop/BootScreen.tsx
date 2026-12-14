"use client";

import { useEffect, useState } from "react";

const messages = ["Reading desktop preferences", "Mounting the project directory", "Starting the geometry viewport"];

export default function BootScreen({ onReady, reduced }: { onReady: () => void; reduced: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("centrinos-booted") === "1"; } catch {}
    if (seen || reduced || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReady();
      return;
    }
    const timers = messages.map((_, index) =>
      window.setTimeout(() => setStep(index + 1), 240 + index * 390)
    );
    timers.push(window.setTimeout(onReady, 1660));
    function skip(event: KeyboardEvent) {
      if (event.key === "Escape") onReady();
    }
    window.addEventListener("keydown", skip);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
    };
  }, [onReady, reduced]);

  return (
    <div className="boot-console" role="dialog" aria-label="Starting centrinOS">
      <div>
        <span className="machine-mark" aria-hidden="true" />
        <h2>centrinOS</h2>
        <p role="status">{messages[Math.min(step, messages.length - 1)]}</p>
        <div className="boot-track" aria-hidden="true"><i style={{ width: ((step + 1) / 4) * 100 + "%" }} /></div>
        <button onClick={onReady} autoFocus>Skip boot <kbd>Esc</kbd></button>
      </div>
    </div>
  );
}
