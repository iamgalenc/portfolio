"use client";

import { useEffect, useRef, useState } from "react";
import TerminalBanner from "./TerminalBanner";
import { useRouter } from "next/navigation";
import {
  archive,
  experience,
  laboratory,
  profile,
  projectBySlug,
  projects,
  selectedWork,
  skills,
  videoWorks,
} from "@/lib/data";
import { useOS, type OSTheme } from "@/lib/os-context";

interface Line {
  kind: "input" | "output" | "muted";
  text: string;
}

const COMMANDS = [
  "help",
  "about",
  "ls",
  "cat <project>",
  "open <app>",
  "work",
  "lab",
  "videos",
  "skills",
  "experience",
  "now",
  "whoami",
  "contact",
  "theme <system|light|dark>",
  "site",
  "clear",
];

const APP_IDS = [
  "home",
  "about",
  "projects",
  "videos",
  "experience",
  "skills",
  "contact",
  "files",
  "viewer",
  "notes",
  "monitor",
  "settings",
] as const;

export default function TerminalApp() {
  const { openApp, updateSettings, settings } = useOS();
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([]);
  const [starting, setStarting] = useState(!settings.reducedMotion);
  const [showBanner, setShowBanner] = useState(true);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node || !starting) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      node.dataset.boot = "running";
      timer = window.setTimeout(() => setStarting(false), 1900);
    });
    observer.observe(node);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, [starting]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  function print(next: Line[]) {
    setLines((prev) => [...prev, ...next]);
  }

  function run(raw: string) {
    const command = raw.trim();
    const [name, ...args] = command.split(/\s+/);
    const arg = args.join(" ");

    if (!command) return;
    setHistory((prev) => [command, ...prev].slice(0, 40));
    setHistoryIndex(-1);
    print([{ kind: "input", text: command }]);

    switch (name.toLowerCase()) {
      case "help":
        print(
          COMMANDS.map((item) => ({
            kind: "output" as const,
            text: "  " + item,
          }))
        );
        print([{ kind: "muted", text: "Ctrl+K opens the palette." }]);
        break;

      case "ls": {
        const groups: [string, typeof projects][] = [
          ["selected", selectedWork],
          ["lab", laboratory],
          ["archive", archive],
        ];
        groups.forEach(([tier, items]) => {
          print([{ kind: "muted", text: `${tier}/` }]);
          print(
            items.map((item) => ({
              kind: "output" as const,
              text: `  ${item.id.padEnd(26)} ${item.year.padEnd(14)} ${item.kind}`,
            }))
          );
        });
        break;
      }

      case "cat": {
        const project = projectBySlug(arg.trim());
        if (!project) {
          print([
            { kind: "muted", text: `No such project: ${arg || "(empty)"}` },
          ]);
          break;
        }
        print([
          { kind: "output", text: `${project.name} — ${project.year}` },
          { kind: "output", text: project.oneLiner },
          { kind: "muted", text: `kind: ${project.kind}` },
          { kind: "muted", text: `stack: ${project.stack.join(", ")}` },
        ]);
        if (project.story) print([{ kind: "output", text: project.story }]);
        if (project.detail) print([{ kind: "output", text: project.detail }]);
        if (project.links?.length) {
          print(
            project.links.map((link) => ({
              kind: "muted" as const,
              text: `${link.label}: ${link.href}`,
            }))
          );
        }
        print([{ kind: "muted", text: `Try: open project ${project.id}` }]);
        break;
      }

      case "open": {
        const target = arg.toLowerCase();
        if (APP_IDS.includes(target as (typeof APP_IDS)[number])) {
          openApp(target as (typeof APP_IDS)[number]);
          print([{ kind: "muted", text: `Opening ${target}…` }]);
          break;
        }
        if (args[0] === "project" && args[1] && projectBySlug(args[1])) {
          router.push(`/projects/${args[1]}`);
          print([{ kind: "muted", text: `Opening /projects/${args[1]}` }]);
          break;
        }
        print([
          {
            kind: "muted",
            text: `Unknown target. Apps: ${APP_IDS.join(", ")}`,
          },
        ]);
        break;
      }

      case "work":
        print(
          selectedWork.map((project) => ({
            kind: "output" as const,
            text: `${project.year}  ${project.name} — ${project.oneLiner}`,
          }))
        );
        break;

      case "lab":
        print(
          laboratory.map((project) => ({
            kind: "output" as const,
            text: `${project.year}  ${project.name} — ${project.oneLiner}`,
          }))
        );
        break;

      case "videos":
        print(
          videoWorks.slice(0, 12).map((video) => ({
            kind: "output" as const,
            text: `${video.year}  ${video.title} — ${video.client}`,
          }))
        );
        print([
          {
            kind: "muted",
            text: `${videoWorks.length} total. Open the Moving image window for the rest.`,
          },
        ]);
        break;

      case "skills":
        Object.entries(skills).forEach(([group, items]) => {
          print([
            { kind: "output", text: group },
            { kind: "muted", text: "  " + items.join(" · ") },
          ]);
        });
        break;

      case "experience":
        experience.forEach((item) => {
          print([
            { kind: "output", text: `${item.role} — ${item.organization}` },
            { kind: "muted", text: `  ${item.date}` },
          ]);
        });
        break;

      case "now":
        profile.now.forEach((item) => {
          print([
            { kind: "output", text: `${item.label}: ${item.value}` },
            { kind: "muted", text: `  ${item.detail}` },
          ]);
        });
        break;

      case "whoami":
        print([
          { kind: "output", text: profile.name },
          { kind: "muted", text: profile.roleLine },
          { kind: "muted", text: `${profile.degree} · ${profile.location}` },
        ]);
        break;

      case "contact":
        print([
          { kind: "output", text: `email: ${profile.email}` },
          { kind: "output", text: `github: ${profile.github}` },
          { kind: "output", text: `linkedin: ${profile.linkedin}` },
          { kind: "output", text: `kaggle: ${profile.kaggle}` },
        ]);
        break;

      case "theme": {
        const map: Record<string, OSTheme> = {
          system: "system", light: "light", dark: "dark",
        };
        const next = map[arg.toLowerCase()];
        if (next) {
          updateSettings({ theme: next });
          print([{ kind: "muted", text: `Theme set to ${next}.` }]);
        } else {
          print([
            {
              kind: "muted",
              text: `Current: ${settings.theme}. Options: ${Object.keys(map).join(", ")}`,
            },
          ]);
        }
        break;
      }

      case "site":
        print([{ kind: "muted", text: "Opening the document version…" }]);
        router.push("/portfolio");
        break;

      case "about":
        openApp("about");
        break;

      case "clear":
        setShowBanner(false);
        setLines([]);
        break;

      default:
        print([
          {
            kind: "muted",
            text: `Command not found: ${name}. Try \`help\`.`,
          },
        ]);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIndex - 1;
      if (next < 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    }
  }

  return (
    <div
      className="shell-console"
      onClick={() => { setStarting(false); inputRef.current?.focus(); }}
    >
      <div ref={scrollRef} className="shell-history no-scrollbar">
        {starting ? (
          <div className="shell-start" aria-label="Starting terminal">
            <p>centrinOS / tty1</p>
            <p>login: galen</p>
            <p>[ ok ] Mounted /home/galen</p>
            <p>[ ok ] Loaded shell commands</p>
            <p>galen@centrinOS:~$ help<span>_</span></p>
          </div>
        ) : showBanner && <TerminalBanner />}
        {lines.map((line, index) => (
          <div
            key={`${index}-${line.text}`}
            className={
              line.kind === "input"
                ? "text-[var(--os-text)]"
                : line.kind === "muted"
                  ? "text-[var(--os-faint)]"
                  : "text-[var(--os-body)]"
            }
          >
            {line.kind === "input" ? (
              <span>
                <span className="text-[var(--os-accent)]">galen@centrin</span>
                <span className="text-[var(--os-faint)]"> ~ % </span>
                {line.text}
              </span>
            ) : (
              <span className="whitespace-pre-wrap break-words">
                {line.text}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="shell-input" data-starting={starting}>
        <span>galen@centrinOS:~$</span>
        <input
          ref={inputRef}
          onFocus={() => setStarting(false)}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 bg-transparent text-[12.5px] text-[var(--os-text)] outline-none placeholder:text-[var(--os-faint)]"
          placeholder="_"
          aria-label="Terminal input"
          autoComplete="off"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
