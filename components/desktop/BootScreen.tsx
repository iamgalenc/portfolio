"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Terminal, ShieldCheck, Radio } from "lucide-react";
import { profile } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

interface BootScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  { text: "CENTRinOS_BOOTLOADER (v2.6.0-BRUTAL) // 2026 RELEASE", delay: 80 },
  { text: "CPU: Quantum Core Engine @ 4.80 GHz [8 Cores, SIMD Enabled]", delay: 200 },
  { text: "Memory: 16384 MB DDR5 OK [Memory Address: 0x7FFF9AC000]", delay: 350 },
  { text: "[  OK  ] Initializing Linux Kernel v6.12-centrinos-rt...", delay: 500 },
  { text: "[  OK  ] Mounting NVMe root partition (/dev/nvme0n1p2)...", delay: 680 },
  { text: "[  OK  ] Loading PyTorch / BERT / YOLO acceleration stack...", delay: 900 },
  { text: "[  OK  ] Synthesizing Web Audio DSP engine & soundcard buffers...", delay: 1150 },
  { text: "[  OK  ] Starting Brutalist Window Manager & Compositor...", delay: 1350 },
  { text: "[  OK  ] Environment ready. Welcome, Operator Galen.", delay: 1550 },
];

export default function BootScreen({ onComplete }: BootScreenProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];

    BOOT_LOGS.forEach((item, index) => {
      const t = setTimeout(() => {
        setLogs((prev) => [...prev, item.text]);
        setProgress(Math.round(((index + 1) / BOOT_LOGS.length) * 100));
        soundFX.playClick(1.0 + index * 0.05);
      }, item.delay);
      timeouts.push(t);
    });

    const finalTimeout = setTimeout(() => {
      soundFX.playBeep(880, 0.08);
      onComplete();
    }, 2000);
    timeouts.push(finalTimeout);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        soundFX.playClick(1.5);
        onComplete();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      timeouts.forEach(clearTimeout);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      onClick={() => {
        soundFX.playClick(1.5);
        onComplete();
      }}
      className="fixed inset-0 z-[99999] flex flex-col justify-between bg-black p-6 font-mono text-xs text-[var(--os-text)] select-none cursor-pointer overflow-hidden"
    >
      {/* Subtle scanline overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_4px] opacity-35" />

      {/* Header */}
      <div className="flex items-center justify-between border-b-2 border-white/20 pb-3 text-[var(--os-muted)]">
        <div className="flex items-center gap-3">
          {profile.osLogo ? (
            <div className="relative h-6 w-6 shrink-0 overflow-hidden">
              <Image
                src={profile.osLogo}
                alt="centrinOS logo"
                fill
                sizes="24px"
                className="object-contain"
              />
            </div>
          ) : (
            <Terminal size={18} className="text-white" />
          )}
          <span className="font-display font-black tracking-widest text-white text-sm sm:text-base">
            CENTRinOS SYSTEM LOADER
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1 text-white">
            <Radio size={13} className="animate-pulse" /> FASTBOOT_OK
          </span>
          <span className="flex items-center gap-1 text-white">
            <ShieldCheck size={13} /> SECURE_TPM2
          </span>
        </div>
      </div>

      {/* Log Output with ASCII Header */}
      <div className="my-auto max-w-3xl space-y-2 py-4">
        <pre className="text-[10px] sm:text-xs text-[var(--os-accent)] font-bold leading-tight select-none mb-4 hidden sm:block">
{`   _____ ______ _   _ _______ _____  _____ _   _  ____   _____ 
  / ____|  ____| \\ | |__   __|  __ \\|_   _| \\ | |/ __ \\ / ____|
 | |    | |__  |  \\| |  | |  | |__) | | | |  \\| | |  | | (___  
 | |    |  __| | . \` |  | |  |  _  /  | | | . \` | |  | |\\___ \\ 
 | |____| |____| |\\  |  | |  | | \\ \\ _| |_| |\\  | |__| |____) |
  \\_____|______|_| \\_|  |_|  |_|  \\_\\_____|_| \\_|\\____/|_____/ `}
        </pre>

        <div className="space-y-1">
          {logs.map((log, index) => (
            <div key={index} className="flex items-center gap-2">
              {log.startsWith("[  OK  ]") ? (
                <>
                  <span className="font-bold text-[var(--os-accent)]">[  OK  ]</span>
                  <span className="text-neutral-200">{log.replace("[  OK  ]", "").trim()}</span>
                </>
              ) : (
                <span className="text-[var(--os-body)]">{log}</span>
              )}
            </div>
          ))}
          <div className="flex items-center gap-1 text-white pt-1">
            <span>&gt;</span>
            <span className="terminal-cursor text-[var(--os-accent)] font-bold">▊</span>
          </div>
        </div>
      </div>

      {/* Progress Footer */}
      <div className="space-y-2 border-t-2 border-white/20 pt-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--os-muted)]">
          <span>INITIALIZING CENTRINOS KERNEL & WORKSPACE...</span>
          <span className="font-bold text-white text-sm">{progress}%</span>
        </div>

        <div className="h-2 w-full overflow-hidden bg-neutral-900 border border-white/30">
          <motion.div
            className="h-full bg-white"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.08 }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] text-neutral-500">
          <span>Aryasatya M. Galen Centrino (Universitas Brawijaya)</span>
          <span className="animate-pulse text-[var(--os-text)] font-bold">[ PRESS ESC OR CLICK TO SKIP ]</span>
        </div>
      </div>
    </motion.div>
  );
}
