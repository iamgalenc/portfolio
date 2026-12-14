"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Monitor, Volume2, VolumeX } from "lucide-react";
import { useOS } from "@/lib/os-context";

export default function TopBar({ page = "Desktop" }: { page?: "Desktop" | "Projects" | "Résumé" | "Reading view" }) {
  const { settings, toggleSound, minimizeAllWindows } = useOS();
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", { hour:"2-digit", minute:"2-digit", timeZone:"Asia/Jakarta" });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <header className="machine-bar">
      {page === "Desktop" ? (
        <button className="machine-brand" onClick={minimizeAllWindows} aria-label="centrinOS, show desktop"><i className="machine-mark" />centrinOS</button>
      ) : (
        <Link className="machine-brand" href="/" aria-label="Return to centrinOS desktop"><i className="machine-mark" />centrinOS</Link>
      )}
      <span className="bar-desktop"><Monitor size={15}/> {page}</span>
      <div className="bar-spacer" />
      {page === "Reading view" ? (
        <Link className="reader-link" href="/resume">Résumé</Link>
      ) : page !== "Résumé" && <Link className="reader-link" href="/portfolio">Reading view</Link>}
      <button className="sound-toggle" onClick={toggleSound} aria-label={settings.soundEnabled ? "Mute sound" : "Enable sound"} title={settings.soundEnabled ? "Mute sound" : "Enable sound"}>
        {settings.soundEnabled ? <Volume2 size={16}/> : <VolumeX size={16}/>}
      </button>
      <span className="machine-clock" aria-label={`Malang time ${time}`}>{time || "--:--"} WIB</span>
    </header>
  );
}
