"use client";

import { useEffect, useRef, useState } from "react";
import { useOS, type OSTheme } from "@/lib/os-context";
import { profile, projects, videoWorks } from "@/lib/data";
import { soundFX } from "@/lib/sound-fx";

interface Line {
  text: string;
  type: "input" | "output" | "error" | "accent" | "ascii";
}

const NEOFETCH = `
        ███████╗ ██████╗ ██╗      galen@centrinos-ws
        ██╔════╝██╔═══██╗██║      -------------------
        █████╗  ██║   ██║██║      OS         : centrinos Linux x86_64
        ██╔══╝  ██║   ██║██║      Kernel     : 6.12-centrinos-rt
        ██║     ╚██████╔╝██║      Host       : Universitas Brawijaya
        ╚═╝      ╚═════╝ ╚═╝      Uptime     : 1042 days (Undergraduate)
                                  Shell      : centrinos-sh v2.6.0
                                  Terminal   : /dev/pts/0 (Brutalist GUI)
                                  CPU        : Data Science & ML Engine
                                  GPU        : PyTorch / BERT / YOLO
                                  Memory     : 16384 MB / 16384 MB OK
                                  Status     : ${profile.status}
                                  Projects   : ${projects.length} Projects
                                  Videos     : ${videoWorks.length} Productions
                                  Contact    : ${profile.email}
                                  GitHub     : ${profile.githubUrl}`;

export default function TerminalApp() {
  const { openApp, updateSettings, toggleSound, settings } = useOS();
  const [lines, setLines] = useState<Line[]>([
    { text: "CENTRinOS Terminal CLI Engine [v2.6.0-BRUTAL]", type: "accent" },
    { text: 'Type "help" for a list of commands, "neofetch" for system telemetry, or "matrix" for rain.', type: "output" },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [lines]);

  function runCommand(raw: string) {
    soundFX.playClick(1.2);
    const cmd = raw.trim();
    const parts = cmd.split(/\s+/);
    const command = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ");

    const newLines: Line[] = [
      ...lines,
      { text: `galen@centrinos:~$ ${cmd}`, type: "input" },
    ];

    switch (command) {
      case "":
        break;

      case "help":
        newLines.push({
          text: `AVAILABLE COMMANDS:
  neofetch       — Display system hardware and portfolio telemetry
  matrix         — Trigger phosphor matrix terminal stream
  theme <name>   — Switch OS theme (mono, matrix, amber, acid, cobalt)
  audio <on|off> — Toggle tactile sound effects engine
  ls             — List virtual filesystem directory contents
  cat <file>     — Output contents of text files (e.g. cat about.txt)
  projects       — Launch Data Science Projects application
  videos         — Launch Video Editing Portfolio application
  skills         — Launch Technical Stack Matrix application
  experience     — Launch Career History application
  contact        — Launch Transmission Channels application
  whoami         — Display current operator identity
  clear          — Clear terminal output buffer
  date           — Print system timestamp`,
          type: "output",
        });
        break;

      case "matrix":
        soundFX.playBeep(440, 0.2);
        newLines.push({
          text: `01000111 01000001 01001100 01000101 01001110 00100000 01000011 01000101 01001110 01010100 01010010 01001001 01001110 01001111 
░█▀▀░█▀█░█░░░█▀▀░█▀█░░░█▀▀░█▀▀░█▀█░▀█▀░█▀▄░▀█▀░█▀█░█▀█░█▀▀░█▀▀
░█░█░█▀█░█░░░█▀▀░█░█░░░█░░░█▀▀░█░█░░█░░█▀▄░░█░░█░█░█░█░▀▀█░▀▀█
░▀▀▀░▀░▀░▀▀▀░▀▀▀░▀░▀░░░▀▀▀░▀▀▀░▀░▀░░▀░░▀░▀░▀▀▀░▀░▀░▀▀▀░▀▀▀░▀▀▀
[SYSTEM READY] // CYBER_MATRIX_STREAM_ONLINE`,
          type: "accent",
        });
        break;

      case "theme":
        if (!arg) {
          newLines.push({
            text: `Current theme: ${settings.theme}. Available: mono, matrix, amber, acid, cobalt`,
            type: "output",
          });
        } else if (["mono", "matrix", "amber", "acid", "cobalt"].includes(arg.toLowerCase())) {
          updateSettings({ theme: arg.toLowerCase() as OSTheme });
          newLines.push({
            text: `[OK] Theme switched to: ${arg.toUpperCase()}`,
            type: "accent",
          });
        } else {
          newLines.push({
            text: `theme: invalid theme '${arg}'. Valid: mono, matrix, amber, acid, cobalt`,
            type: "error",
          });
        }
        break;

      case "audio":
        if (arg.toLowerCase() === "on") {
          updateSettings({ soundEnabled: true });
          newLines.push({ text: "[OK] Web Audio Sound FX enabled.", type: "accent" });
        } else if (arg.toLowerCase() === "off") {
          updateSettings({ soundEnabled: false });
          newLines.push({ text: "[OK] Web Audio Sound FX muted.", type: "output" });
        } else {
          toggleSound();
          newLines.push({
            text: `Sound FX is now ${!settings.soundEnabled ? "ENABLED" : "MUTED"}.`,
            type: "output",
          });
        }
        break;

      case "ls":
        newLines.push({
          text: `drwxr-xr-x  projects/
drwxr-xr-x  videos/
drwxr-xr-x  skills/
drwxr-xr-x  experience/
-rw-r--r--  about.txt
-rw-r--r--  contact.txt
-rw-r--r--  certifications.txt
-rw-r--r--  resume.pdf`,
          type: "output",
        });
        break;

      case "cat":
        if (!arg) {
          newLines.push({ text: "cat: missing file operand", type: "error" });
        } else if (arg.toLowerCase().includes("about")) {
          newLines.push({
            text: `${profile.name} (${profile.nickname})\n${profile.role} • ${profile.secondaryRole}\n${profile.university}\n${profile.tagline}`,
            type: "output",
          });
        } else if (arg.toLowerCase().includes("contact")) {
          newLines.push({
            text: `Email: ${profile.email}\nGitHub: ${profile.githubUrl}\nLinkedIn: ${profile.linkedinUrl}\nKaggle: ${profile.kaggleUrl}`,
            type: "output",
          });
        } else {
          newLines.push({ text: `cat: ${arg}: No such file or directory`, type: "error" });
        }
        break;

      case "neofetch":
      case "fetch":
        newLines.push({ text: NEOFETCH, type: "accent" });
        break;

      case "whoami":
        newLines.push({
          text: `${profile.name} [Data Science @ Universitas Brawijaya // Freelance Video Editor]`,
          type: "output",
        });
        break;

      case "date":
        newLines.push({ text: new Date().toString(), type: "output" });
        break;

      case "sudo":
        newLines.push({
          text: "galen is in the sudoers file. This incident will be reported to the central AI mainframe.",
          type: "error",
        });
        break;

      case "projects":
        openApp("projects");
        newLines.push({ text: "Launching Data Science Projects...", type: "output" });
        break;

      case "videos":
      case "video":
        openApp("videos");
        newLines.push({ text: "Launching Video Portfolio...", type: "output" });
        break;

      case "skills":
        openApp("skills");
        newLines.push({ text: "Launching Skills Matrix...", type: "output" });
        break;

      case "experience":
        openApp("experience");
        newLines.push({ text: "Launching Career History...", type: "output" });
        break;

      case "contact":
        openApp("contact");
        newLines.push({ text: "Launching Transmission Channels...", type: "output" });
        break;

      case "about":
        openApp("about");
        newLines.push({ text: "Launching About Galen...", type: "output" });
        break;

      case "clear":
        setLines([]);
        setInput("");
        return;

      default:
        soundFX.playBeep(300, 0.05);
        newLines.push({
          text: `centrinos: command not found: "${command}". Type "help" for valid commands.`,
          type: "error",
        });
    }

    setLines(newLines);
    setHistory((h) => [...h, cmd]);
    setHistIndex(-1);
    setInput("");
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const idx = histIndex === -1 ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(idx);
      setInput(history[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex === -1) return;
      const idx = histIndex + 1;
      if (idx >= history.length) {
        setHistIndex(-1);
        setInput("");
      } else {
        setHistIndex(idx);
        setInput(history[idx]);
      }
    }
  }

  return (
    <div
      className="flex h-full flex-col bg-[var(--os-bg)] p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed text-[var(--os-body)] select-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap space-y-1.5 font-mono">
        {lines.map((l, i) => (
          <div
            key={i}
            className={
              l.type === "input"
                ? "text-[var(--os-text)] font-bold"
                : l.type === "accent"
                ? "text-[var(--os-accent)] font-bold"
                : l.type === "error"
                ? "text-red-400 font-bold"
                : "text-[var(--os-body)]"
            }
          >
            {l.text}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-3 border-t-2 border-[var(--os-border)] font-mono">
        <span className="text-[var(--os-accent)] font-bold">galen@centrinos:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="os-input flex-1 font-bold text-[var(--os-text)]"
          aria-label="Terminal command input"
          autoFocus
        />
        <span className="terminal-cursor text-[var(--os-accent)] font-black">▊</span>
      </div>
    </div>
  );
}