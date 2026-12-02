"use client";

import { useEffect, useState } from "react";
import { counts } from "@/lib/data";
import { useOS } from "@/lib/os-context";

function formatDuration(ms: number) {
  const total = Math.floor(ms / 1000);
  const h = String(Math.floor(total / 3600)).padStart(2, "0");
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function SystemMonitorApp() {
  const { windows, settings } = useOS();
  const [now, setNow] = useState<Date | null>(null);
  const [startedAt] = useState(() => Date.now());
  const [viewport, setViewport] = useState<string>("—");

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const update = () => setViewport(`${window.innerWidth}×${window.innerHeight}`);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const memory = (
    navigator as Navigator & { deviceMemory?: number }
  ).deviceMemory;

  const rows: { label: string; value: string }[] = [
    {
      label: "Local time",
      value: now
        ? now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        : "—",
    },
    {
      label: "Session",
      value: now ? formatDuration(now.getTime() - startedAt) : "—",
    },
    { label: "Open windows", value: String(windows.length) },
    { label: "Theme", value: settings.theme },
    { label: "Viewport", value: viewport },
    {
      label: "Language",
      value: typeof navigator !== "undefined" ? navigator.language : "—",
    },
    { label: "Device memory", value: memory ? `${memory} GB` : "not exposed" },
    {
      label: "Timezone",
      value:
        typeof Intl !== "undefined"
          ? Intl.DateTimeFormat().resolvedOptions().timeZone
          : "—",
    },
  ];

  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">Monitor</p>
      <h1 className="display-lg mt-2">A readout, not a dashboard.</h1>
      <p className="body-copy mt-2 max-w-[46ch]">
        Everything here comes from the browser. It is not a real system monitor —
        but it does tell you which machine you left this tab open on.
      </p>

      <dl className="mt-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 border-t border-[var(--os-border)] py-2.5"
          >
            <dt className="meta">{row.label}</dt>
            <dd className="font-mono text-[12px] text-[var(--os-text)]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--os-border)] border border-[var(--os-border)]">
        {[
          { label: "Projects", value: counts.projects },
          { label: "Videos", value: counts.videos },
          { label: "Certs", value: counts.certifications },
        ].map((stat) => (
          <div key={stat.label} className="px-3 py-3 text-center">
            <p className="text-[18px] font-medium text-[var(--os-text)]">
              {stat.value}
            </p>
            <p className="kicker mt-0.5 text-[9px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
