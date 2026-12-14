"use client";

import { useOS, DEFAULT_SETTINGS } from "@/lib/os-context";
import { Monitor, Sun, Moon } from "@/components/DotIcons";

const THEMES = [
  { id: "system", label: "System", Icon: Monitor },
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
] as const;

const WALLPAPERS = ["graphite", "grid", "dots", "solid"];

export default function SettingsApp() {
  const { settings, updateSettings, toggleSound } = useOS();

  return (
    <div className="p-5 sm:p-7">
      <h1 className="text-3xl tracking-tight font-semibold">Settings.</h1>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm">Appearance</legend>
        <div className="appearance-options">
          {THEMES.map(({ id, label, Icon }) => (
            <label key={id}>
              <input type="radio" name="appearance" className="sr-only" checked={settings.theme === id}
                onChange={() => updateSettings({ theme: id })} />
              <Icon />{label}
            </label>
          ))}
        </div>
        <p className="meta mt-2">System follows your device across all pages.</p>
      </fieldset>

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
            label="Desktop artwork"
            note="Animate the wallpaper contours"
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
            note="Pause artwork and skip startup and window animations"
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
        onClick={() => updateSettings(DEFAULT_SETTINGS)}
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
