"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AppId } from "./data";
import { soundFX } from "./sound-fx";

export type OSTheme = "system" | "light" | "dark";

export interface WindowState {
  id: string;
  app: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  z: number;
  pid: number;
  arranged?: boolean;
}

export interface Settings {
  theme: OSTheme;
  wallpaper: string;
  soundEnabled: boolean;
  showWidgets: boolean;
  animationIntensity: "low" | "medium" | "high";
  reducedMotion: boolean;
}

interface OSContextValue {
  windows: WindowState[];
  activeWindowId: string | null;
  openApp: (app: AppId, opts?: { title?: string }) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, width: number, height: number) => void;
  restoreWindow: (id: string) => void;
  tileWindows: () => void;
  arrangeDesktop: () => void;
  minimizeAllWindows: () => void;
  restoreAllWindows: () => void;
  closeAllWindows: () => void;
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  isMobile: boolean;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleSound: () => void;
}

const OSContext = createContext<OSContextValue | null>(null);

const APP_TITLES: Record<AppId, string> = {
  home: "Home",
  about: "About",
  projects: "Projects",
  videos: "Moving image",
  experience: "Experience",
  skills: "Skills",
  contact: "Contact",
  terminal: "Terminal",
  files: "Files",
  notes: "Scratchpad",
  viewer: "Viewer",
  monitor: "Monitor",
  settings: "Settings",
};

export const DEFAULT_SETTINGS: Settings = {
  theme: "system",
  wallpaper: "graphite",
  soundEnabled: false,
  showWidgets: true,
  animationIntensity: "medium",
  reducedMotion: false,
};


let zCounter = 10;
let windowCounter = 1;
let pidCounter = 1042;

function defaultWindow(app: AppId, index: number): WindowState {
  const id = `${app}-${Date.now()}-${++windowCounter}`;
  const base = {
    id,
    app,
    title: APP_TITLES[app] || app.toUpperCase(),
    minimized: false,
    maximized: false,
    z: ++zCounter,
    pid: ++pidCounter,
  };

  const screenW = typeof window !== "undefined" ? window.innerWidth : 1280;
  const screenH = typeof window !== "undefined" ? window.innerHeight : 860;

  const w = Math.min(920, Math.max(340, screenW - 160));
  const h = Math.min(600, Math.max(380, screenH - 190));

  let x = Math.max(16, Math.round((screenW - w) / 2) - 40);
  let y = Math.max(52, Math.round((screenH - h) / 2) - 24);

  const cascade = (index % 5) * 24;
  x = Math.min(Math.max(16, x + cascade), Math.max(16, screenW - w - 16));
  y = Math.min(Math.max(52, y + cascade), Math.max(52, screenH - h - 52));

  return { ...base, x, y, width: w, height: h };
}

const startupApps: AppId[] = ["terminal", "viewer", "about", "contact", "projects"];

function arrange(windows: WindowState[]): WindowState[] {
  const others = windows.filter(win => !startupApps.includes(win.app))
    .map(win => ({ ...win, minimized: true }));
  const arranged = startupApps.map((app, index) => {
    const win = windows.find(item => item.app === app) ?? defaultWindow(app, index);
    return { ...win, z: ++zCounter, arranged: true, minimized: false, maximized: false };
  });
  return [...others, ...arranged];
}

export function OSProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const activeWindowId = windows.reduce<WindowState | null>((top, win) =>
    !win.minimized && (!top || win.z > top.z) ? win : top, null)?.id ?? null;
  const arrangeDesktop = useCallback(() => setWindows(arrange), []);
  useEffect(() => { setWindows(prev => prev.length ? prev : arrange(prev)); }, []);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  useEffect(() => {
    if (!settingsLoaded) return;
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme = settings.theme === "system"
        ? (system.matches ? "dark" : "light") : settings.theme;
    };
    apply();
    if (settings.theme !== "system") return;
    system.addEventListener("change", apply);
    return () => system.removeEventListener("change", apply);
  }, [settings.theme, settingsLoaded]);

  // Sync sound engine state
  useEffect(() => {
    soundFX.enabled = settings.soundEnabled;
  }, [settings.soundEnabled]);

  // Load saved settings
  useEffect(() => {
    try {
      const stored = localStorage.getItem("centrinos-os-settings");
      if (stored) {
        const saved = JSON.parse(stored);
        const theme = saved.theme === "mono" ? "light"
          : ["matrix", "amber", "acid", "cobalt"].includes(saved.theme) ? "dark"
          : ["dark", "light"].includes(saved.theme) ? saved.theme : "system";
        setSettings(prev => ({ ...prev, ...saved, theme }));
      }
    } catch {}
    setSettingsLoaded(true);
  }, []);

  useEffect(() => {
    if (!settingsLoaded) return;
    try { localStorage.setItem("centrinos-os-settings", JSON.stringify(settings)); } catch {}
  }, [settings, settingsLoaded]);

  // Viewport resize tracking
  useEffect(() => {
    if (typeof window !== "undefined") {
      const check = () => setIsMobile(window.innerWidth < 1000 || window.innerHeight < 580);
      check();
      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
    }
  }, []);

  // Global keyboard shortcuts (Ctrl+K or Cmd+K for command palette)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!document.querySelector(".machine-body:not([inert])")) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        soundFX.playClick(1.3);
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openApp = useCallback(
    (app: AppId, opts?: { title?: string }) => {
      soundFX.playWindowOpen();
      setWindows((prev) => {
        const existing = prev.find(w => w.app === app);
        if (existing) {
          return prev.map((w) =>
            w.id === existing.id ? { ...w, minimized: false, maximized: isMobile || w.maximized, z: ++zCounter } : w
          );
        }
        const win = defaultWindow(app, prev.length);
        if (isMobile) win.maximized = true;
        if (opts?.title) win.title = opts.title;
        return [...prev, win];
      });
    },
    [isMobile]
  );

  const closeWindow = useCallback((id: string) => {
    soundFX.playWindowClose();
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    soundFX.playClick(0.8);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  }, []);

  const toggleMaximize = useCallback((id: string) => {
    soundFX.playClick(1.2);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, maximized: !w.maximized, z: ++zCounter } : w
      )
    );
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, z: ++zCounter } : w))
    );
  }, []);

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, arranged: false, x, y } : w))
    );
  }, []);

  const restoreWindow = useCallback((id: string) => {
    soundFX.playWindowOpen();
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, minimized: false, z: ++zCounter } : w
      )
    );
  }, []);

  const resizeWindow = useCallback((id: string, width: number, height: number) => {
    setWindows(prev => prev.map(win => win.id === id ? { ...win, arranged: false, width, height } : win));
  }, []);

  // Tiling Window Manager helper
  const tileWindows = useCallback(() => {
    soundFX.playClick(1.3);
    const area = document.querySelector<HTMLElement>(".work-area");
    if (!area) return;
    const { clientWidth: width, clientHeight: height } = area;
    setWindows(prev => {
      const visible = prev.filter(win => !win.minimized);
      if (!visible.length) return prev;
      const cols = visible.length === 1 ? 1 : Math.min(visible.length, Math.max(2, Math.round(Math.sqrt(visible.length * width / height))));
      const rows = Math.ceil(visible.length / cols);
      const gap = 8;
      const cellWidth = Math.floor((width - gap * (cols + 1)) / cols);
      const cellHeight = Math.floor((height - gap * (rows + 1)) / rows);
      return prev.map(win => {
        if (win.minimized) return win;
        const index = visible.findIndex(item => item.id === win.id);
        return { ...win, arranged: false, maximized: false, width: cellWidth, height: cellHeight,
          x: gap + (index % cols) * (cellWidth + gap),
          y: gap + Math.floor(index / cols) * (cellHeight + gap) };
      });
    });
  }, []);

  const minimizeAllWindows = useCallback(() => {
    soundFX.playClick(0.7);
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: true })));
  }, []);

  const restoreAllWindows = useCallback(() => {
    soundFX.playWindowOpen();
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: false })));
  }, []);

  const closeAllWindows = useCallback(() => {
    soundFX.playWindowClose();
    setWindows([]);
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    if (patch.theme) soundFX.playThemeSwitch();
    else soundFX.playClick();
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleSound = useCallback(() => {
    const next = !settings.soundEnabled;
    soundFX.enabled = next;
    if (next) soundFX.playBeep(600, 0.08);
    setSettings((prev) => ({ ...prev, soundEnabled: next }));
  }, [settings.soundEnabled]);

  const value = useMemo<OSContextValue>(
    () => ({
      windows,
      activeWindowId,
      openApp,
      closeWindow,
      minimizeWindow,
      toggleMaximize,
      focusWindow,
      moveWindow,
      resizeWindow,
      restoreWindow,
      tileWindows,
      arrangeDesktop,
      minimizeAllWindows,
      restoreAllWindows,
      closeAllWindows,
      settings,
      updateSettings,
      isMobile,
      commandPaletteOpen,
      setCommandPaletteOpen,
      toggleSound,
    }),
    [
      windows,
      activeWindowId,
      openApp,
      closeWindow,
      minimizeWindow,
      toggleMaximize,
      focusWindow,
      moveWindow,
      resizeWindow,
      restoreWindow,
      tileWindows,
      arrangeDesktop,
      minimizeAllWindows,
      restoreAllWindows,
      closeAllWindows,
      settings,
      updateSettings,
      isMobile,
      commandPaletteOpen,
      toggleSound,
    ]
  );

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error("useOS must be used within OSProvider");
  return ctx;
}
