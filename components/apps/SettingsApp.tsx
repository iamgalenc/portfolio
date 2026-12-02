"use client";

import { useOS, type OSTheme } from "@/lib/os-context";
import { soundFX } from "@/lib/sound-fx";

const THEMES: { id: OSTheme; label: string; note: string }[] = [
  { id: "mono", label: "Studio", note: "Graphite and citrus — the default" },
  { id: "matrix", label: "Terminal green", note: "Phosphor reading mode" },
  { id: "amber", label: "Amber CRT", note: "Warm, low contrast" },
  { id: "acid", label: "Acid", note: "Lime on near-black" },
  { id: "cobalt", label: "Cobalt", note: "Muted blue" },
];

const WALLPAPERS = ["graphite", "grid", "dots", "solid"];

export default function SettingsApp() {
  const { settings, updateSettings, toggleSound } = useOS();

  return (
    <div className="p-5 sm:p-7">
      <p className="kicker">Settings</p>
      <h1 className="display-lg mt-2">Workspace preferences.</h1>
      <p className="body-copy mt-2 max-w-[48ch]">
        Saved to this browser only. The document version of the site does not
        use these settings.
      </p>

      <section className="mt-6">
        <h2 className="kicker border-b border-[var(--os-border)] pb-1.5">
          Theme
        </h2>
        <div className="mt-2">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => updateSettings({ theme: theme.id })}
              className={`flex w-full items-baseline justify-between gap-4 border-b border-[var(--os-border)] py-2.5 text-left transition-colors hover:bg-[var(--os-surface-2)] ${
                settings.theme === theme.id
                  ? "text-[var(--os-text)]"
                  : "text-[var(--os-body)]"
              }`}
            >
              <span>
                <span className="block text-[13px]">{theme.label}</span>
                <span className="meta block text-[10.5px]">{theme.note}</span>
              </span>
              {settings.theme === theme.id ? (
                <span className="meta shrink-0 text-[var(--os-accent)]">
                  current
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="kicker border-b border-[var(--os-border)] pb-1.5">
          Wallpaper
        </h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {WALLPAPERS.map((wallpaper) => (
            <button
              key={wallpaper}
              onClick={() => updateSettings({ wallpaper })}
              aria-pressed={settings.wallpaper === wallpaper}
              className={`chip ${
                settings.wallpaper === wallpaper ? "chip-on" : ""
              }`}
            >
              {wallpaper}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="kicker border-b border-[var(--os-border)] pb-1.5">
          Behaviour
        </h2>
        <div className="mt-1">
          <Toggle
            label="Desktop widgets"
            note="Profile card and current work on the desktop"
            checked={settings.showWidgets}
            onChange={(value) => updateSettings({ showWidgets: value })}
          />
          <Toggle
            label="Interface sound"
            note="Short synthesised clicks"
            checked={settings.soundEnabled}
            onChange={() => toggleSound()}
          />
          <Toggle
            label="Reduced motion"
            note="Removes window and palette animation"
            checked={settings.reducedMotion}
            onChange={(value) => updateSettings({ reducedMotion: value })}
          />
        </div>
      </section>

      <section className="mt-6">
        <h2 className="kicker border-b border-[var(--os-border)] pb-1.5">
          Animation
        </h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {(["low", "medium", "high"] as const).map((level) => (
            <button
              key={level}
              onClick={() => updateSettings({ animationIntensity: level })}
              aria-pressed={settings.animationIntensity === level}
              className={`chip ${
                settings.animationIntensity === level ? "chip-on" : ""
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </section>

      <button
        onClick={() => {
          localStorage.removeItem("centrinos-os-settings");
          soundFX.playClick();
        }}
        className="btn-quiet mt-7 hover:text-[var(--os-text)]"
      >
        Reset stored settings
      </button>
    </div>
  );
}

function Toggle({
  label,
  note,
  checked,
  onChange,
}: {
  label: string;
  note: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
      className="flex w-full items-center justify-between gap-4 border-b border-[var(--os-border)] py-2.5 text-left"
    >
      <span>
        <span className="block text-[13px] text-[var(--os-text)]">{label}</span>
        <span className="meta block text-[10.5px]">{note}</span>
      </span>
      <span
        className={`h-4 w-8 shrink-0 border transition-colors ${
          checked
            ? "border-[var(--os-accent)] bg-[var(--os-accent)]"
            : "border-[var(--os-border-strong)] bg-transparent"
        }`}
      >
        <span
          className={`block h-full w-1/2 transition-transform ${
            checked
              ? "translate-x-full bg-[var(--os-accent-fg)]"
              : "translate-x-0 bg-[var(--os-border-strong)]"
          }`}
        />
      </span>
    </button>
  );
}
