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

export type OSTheme = "mono" | "matrix" | "amber" | "acid" | "cobalt";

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
  restoreWindow: (id: string) => void;
  tileWindows: () => void;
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
  monitor: "Monitor",
  settings: "Settings",
};

const DEFAULT_SETTINGS: Settings = {
  theme: "mono",
  wallpaper: "graphite",
  soundEnabled: false,
  showWidgets: true,
  animationIntensity: "medium",
  reducedMotion: false,
};


let zCounter = 10;
let windowCounter = 1;
let pidCounter = 1042;

function defaultWindow(app: AppId, index: number, isInitial = false): WindowState {
  const id = isInitial ? `window-${app}-init` : `${app}-${Date.now()}-${++windowCounter}`;
  const base = {
    id,
    app,
    title: APP_TITLES[app] || app.toUpperCase(),
    minimized: false,
    maximized: false,
    z: ++zCounter,
    pid: ++pidCounter,
  };

  // The first window is rendered during SSR, so its geometry must not depend
  // on `window`. It is centred on mount by the effect in OSProvider.
  if (isInitial) {
    return { ...base, x: 64, y: 72, width: 900, height: 560 };
  }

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

export function OSProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>(() => [
    defaultWindow("home", 0, true),
  ]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(
    () => "window-home-init"
  );
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [isMobile, setIsMobile] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Sync theme attribute to <html>
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", settings.theme);
    }
  }, [settings.theme]);

  // Sync sound engine state
  useEffect(() => {
    soundFX.enabled = settings.soundEnabled;
  }, [settings.soundEnabled]);

  // Load saved settings
  useEffect(() => {
    const stored = localStorage.getItem("centrinos-os-settings");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSettings((prev) => ({ ...prev, ...parsed }));
      } catch {}
    }
  }, []);

  // Save settings
  useEffect(() => {
    localStorage.setItem("centrinos-os-settings", JSON.stringify(settings));
  }, [settings]);

  // Centre the initial window once the real viewport is known.
  useEffect(() => {
    const width = Math.min(940, Math.max(340, window.innerWidth - 96));
    const height = Math.min(620, Math.max(380, window.innerHeight - 168));
    const x = Math.max(16, Math.round((window.innerWidth - width) / 2) - 40);
    const y = Math.max(56, Math.round((window.innerHeight - height) / 2) - 20);

    setWindows((prev) =>
      prev.map((win) =>
        win.id.endsWith("-init") ? { ...win, x, y, width, height } : win
      )
    );
  }, []);

  // Viewport resize tracking
  useEffect(() => {
    if (typeof window !== "undefined") {
      const check = () => setIsMobile(window.innerWidth < 768);
      check();
      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
    }
  }, []);

  // Global keyboard shortcuts (Ctrl+K or Cmd+K for command palette)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
        const existing = prev.find((w) => w.app === app && !w.minimized);
        if (existing) {
          setActiveWindowId(existing.id);
          return prev.map((w) =>
            w.id === existing.id ? { ...w, z: ++zCounter } : w
          );
        }
        const minimized = prev.find((w) => w.app === app && w.minimized);
        if (minimized) {
          setActiveWindowId(minimized.id);
          return prev.map((w) =>
            w.id === minimized.id
              ? { ...w, minimized: false, z: ++zCounter }
              : w
          );
        }
        const win = defaultWindow(app, prev.length);
        if (opts?.title) win.title = opts.title;
        setActiveWindowId(win.id);
        return [...prev, win];
      });
    },
    []
  );

  const closeWindow = useCallback((id: string) => {
    soundFX.playWindowClose();
    setWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveWindowId((cur) => (cur === id ? null : cur));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    soundFX.playClick(0.8);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
    setActiveWindowId((cur) => (cur === id ? null : cur));
  }, []);

  const toggleMaximize = useCallback((id: string) => {
    soundFX.playClick(1.2);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, maximized: !w.maximized } : w
      )
    );
  }, []);

  const focusWindow = useCallback((id: string) => {
    setActiveWindowId(id);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, z: ++zCounter } : w))
    );
  }, []);

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  }, []);

  const restoreWindow = useCallback((id: string) => {
    soundFX.playWindowOpen();
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, minimized: false, z: ++zCounter } : w
      )
    );
    setActiveWindowId(id);
  }, []);

  // Tiling Window Manager helper
  const tileWindows = useCallback(() => {
    soundFX.playClick(1.3);
    const screenW = typeof window !== "undefined" ? window.innerWidth : 1280;
    const screenH = typeof window !== "undefined" ? window.innerHeight : 860;
    const availH = screenH - 128; // top bar + dock

    setWindows((prev) => {
      const activeWins = prev.filter((w) => !w.minimized);
      if (activeWins.length === 0) return prev;

      if (activeWins.length === 1) {
        return prev.map((w) =>
          !w.minimized
            ? { ...w, x: 16, y: 56, width: screenW - 32, height: availH, maximized: false }
            : w
        );
      }

      if (activeWins.length === 2) {
        const halfW = Math.floor((screenW - 48) / 2);
        return prev.map((w) => {
          if (w.minimized) return w;
          const idx = activeWins.findIndex((aw) => aw.id === w.id);
          return {
            ...w,
            x: 16 + idx * (halfW + 16),
            y: 56,
            width: halfW,
            height: availH,
            maximized: false,
          };
        });
      }

      // 3+ windows: 2 column grid
      const cols = 2;
      const rows = Math.ceil(activeWins.length / cols);
      const cellW = Math.floor((screenW - 48) / cols);
      const cellH = Math.floor((availH - 12) / rows);

      return prev.map((w) => {
        if (w.minimized) return w;
        const idx = activeWins.findIndex((aw) => aw.id === w.id);
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        return {
          ...w,
          x: 16 + col * (cellW + 16),
          y: 56 + row * (cellH + 12),
          width: cellW,
          height: cellH,
          maximized: false,
        };
      });
    });
  }, []);

  const minimizeAllWindows = useCallback(() => {
    soundFX.playClick(0.7);
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: true })));
    setActiveWindowId(null);
  }, []);

  const restoreAllWindows = useCallback(() => {
    soundFX.playWindowOpen();
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: false })));
  }, []);

  const closeAllWindows = useCallback(() => {
    soundFX.playWindowClose();
    setWindows([]);
    setActiveWindowId(null);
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
      restoreWindow,
      tileWindows,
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
      restoreWindow,
      tileWindows,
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