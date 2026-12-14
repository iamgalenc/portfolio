"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Volume2, VolumeX, Wifi, WifiOff } from "@/components/DotIcons";
import { useOS } from "@/lib/os-context";

export default function TopBar({ page = "Desktop" }: { page?: "Desktop" | "Projects" | "Résumé" | "Reading view" }) {
  const { settings, toggleSound, arrangeDesktop, openApp } = useOS();
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  const [time, setTime] = useState("");
  const [quarter, setQuarter] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", { hour:"2-digit", minute:"2-digit", timeZone:"Asia/Jakarta" });
    const tick = () => {
      const date = new Date();
      setTime(clock.format(date));
      const local = new Date(date.getTime() + 7 * 3600000);
      setQuarter(`Q${Math.floor(local.getUTCMonth() / 3) + 1} ${local.getUTCFullYear()}`);
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <header className="machine-bar">
      {page === "Desktop" ? (
        <button className="machine-brand" onClick={arrangeDesktop} aria-label="centrinOS, restore desktop layout"><i className="machine-mark" />centrinOS</button>
      ) : (
        <Link className="machine-brand" href="/" aria-label="Return to centrinOS desktop"><i className="machine-mark" />centrinOS</Link>
      )}
      {page === "Desktop" ? (
        <nav aria-label="Desktop navigation" className="desk-navigation">
          <button onClick={arrangeDesktop}>[ Desktop ]</button>
          <button onClick={() => openApp("projects")}>[ Work ]</button>
          <button onClick={() => openApp("about")}>[ About ]</button>
          <button onClick={() => openApp("contact")}>[ Contact ]</button>
        </nav>
      ) : (
        <nav aria-label="Site navigation" className="desk-navigation">
          <Link href="/">[ Desktop ]</Link>
          <Link href="/projects">[ Work ]</Link>
          <Link href="/portfolio#profile">[ About ]</Link>
          <Link href="/portfolio#contact">[ Contact ]</Link>
        </nav>
      )}
      <div className="bar-spacer" />
      <span className="network-state" title={online ? "Online" : "Offline"}>
        <span>{quarter}</span>
        {online ? <Wifi size={18} aria-label="Online" /> : <WifiOff size={18} aria-label="Offline" />}
      </span>
      <button className="sound-toggle" onClick={toggleSound} aria-label={settings.soundEnabled ? "Mute sound" : "Enable sound"} title={settings.soundEnabled ? "Mute sound" : "Enable sound"}>
        {settings.soundEnabled ? <Volume2 size={18}/> : <VolumeX size={18}/>}
      </button>
      <span className="machine-clock" aria-label={`Malang time ${time}`}>{time || "--:--"} WIB</span>
    </header>
  );
}
