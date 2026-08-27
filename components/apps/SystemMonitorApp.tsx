"use client";

import { useEffect, useState } from "react";
import { Activity, Layers, Video, Award, GraduationCap, Cpu, Terminal } from "lucide-react";
import { projects, videoWorks } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

export default function SystemMonitorApp() {
  const [cpuCores, setCpuCores] = useState([42, 68, 25, 80, 55, 30, 92, 48]);
  const [processes, setProcesses] = useState([
    { pid: 1024, user: "galen", cpu: "28.4%", mem: "1.4 GB", name: "python3 bert_sentiment_pipeline.py" },
    { pid: 1032, user: "galen", cpu: "18.2%", mem: "820 MB", name: "node next-server --port 3000" },
    { pid: 1045, user: "galen", cpu: "12.0%", mem: "3.2 GB", name: "premiere_pro --render-master" },
    { pid: 1060, user: "galen", cpu: "4.5%", mem: "240 MB", name: "selenium_tokoscrapper.exe" },
    { pid: 1088, user: "galen", cpu: "1.1%", mem: "48 MB", name: "nanomon_daemon (serial/I2C)" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuCores((cores) =>
        cores.map((c) => Math.min(98, Math.max(12, c + Math.floor((Math.random() - 0.5) * 18))))
      );
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  function killProcess(pid: number) {
    soundFX.playClick(0.7);
    setProcesses((prev) => prev.filter((p) => p.pid !== pid));
  }

  return (
    <div className="p-6 sm:p-8 select-text overflow-y-auto space-y-6 font-mono text-xs">
      {/* Header */}
      <div className="border-b-2 border-[var(--os-border)] pb-4">
        <div className="flex items-center gap-2">
          <span className="os-badge-stamp">SYS::KERNEL_DIAGNOSTICS</span>
          <span className="os-badge-stamp">8_CORES_ONLINE</span>
        </div>
        <h2 className="os-title-lg flex items-center gap-2 mt-1">
          <Activity size={22} className="text-[var(--os-accent)]" />
          System Telemetry &amp; Workload Metrics
        </h2>
        <p className="font-sans text-[var(--os-muted)] mt-0.5">
          Real-time computational load, memory distribution, and portfolio repository telemetry.
        </p>
      </div>

      {/* Multi-Core CPU Gauge Matrix */}
      <div className="os-panel p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-[var(--os-border)] pb-2">
          <span className="os-kicker flex items-center gap-1.5">
            <Cpu size={14} className="text-[var(--os-accent)]" /> CPU CORE THREADS (8x QUANTUM CLUSTERS)
          </span>
          <span className="os-badge-stamp">HOST: CENTRINOS_UB</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {cpuCores.map((load, index) => (
            <div key={index} className="border border-[var(--os-border)] bg-[var(--os-surface-2)] p-2.5 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--os-muted)]">CORE #{index}</span>
                <span className="font-bold text-[var(--os-text)]">{load}%</span>
              </div>
              <div className="h-2 w-full bg-[var(--os-bg)] border border-[var(--os-border)]">
                <div
                  className="h-full bg-[var(--os-accent)] transition-all duration-300"
                  style={{ width: `${load}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* High-Density Metric Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "DATA SCIENCE REPOS", val: projects.length, icon: Layers },
          { label: "VIDEO REELS", val: videoWorks.length, icon: Video },
          { label: "CERTIFICATIONS", val: "07", icon: GraduationCap },
          { label: "SINEC 2025 AWARDS", val: "02", icon: Award },
        ].map((item) => (
          <div key={item.label} className="os-panel p-4">
            <div className="flex items-center gap-2 text-[var(--os-muted)] mb-1">
              <item.icon size={15} className="text-[var(--os-text)]" />
              <span className="text-[10px] font-bold truncate">{item.label}</span>
            </div>
            <div className="os-stat text-3xl">{item.val}</div>
          </div>
        ))}
      </div>

      {/* Active Process Manager Table */}
      <div className="os-panel p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-[var(--os-border)] pb-2">
          <span className="os-kicker flex items-center gap-1.5">
            <Terminal size={14} className="text-[var(--os-accent)]" /> ACTIVE PROCESS SCHEDULER
          </span>
          <span className="os-meta">{processes.length} RUNNING TASKS</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-[var(--os-border)] text-[var(--os-muted)] text-[10px]">
                <th className="py-1.5 px-2">PID</th>
                <th className="py-1.5 px-2">USER</th>
                <th className="py-1.5 px-2">CPU%</th>
                <th className="py-1.5 px-2">MEM</th>
                <th className="py-1.5 px-2">COMMAND</th>
                <th className="py-1.5 px-2 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {processes.map((p) => (
                <tr key={p.pid} className="border-b border-[var(--os-border)] hover:bg-[var(--os-surface-3)]">
                  <td className="py-2 px-2 font-bold text-[var(--os-accent)]">{p.pid}</td>
                  <td className="py-2 px-2 text-[var(--os-muted)]">{p.user}</td>
                  <td className="py-2 px-2">{p.cpu}</td>
                  <td className="py-2 px-2">{p.mem}</td>
                  <td className="py-2 px-2 text-[var(--os-text)] font-semibold truncate max-w-xs">{p.name}</td>
                  <td className="py-2 px-2 text-right">
                    <button
                      onClick={() => killProcess(p.pid)}
                      className="px-2 py-0.5 border border-red-800 bg-red-950/40 text-red-400 hover:bg-red-900 hover:text-white transition-colors cursor-pointer text-[10px]"
                    >
                      KILL
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}