/**
 * TechPlate — a generated technical plate.
 *
 * Used wherever a project has no screenshot yet. Every plate is derived
 * deterministically from its label, so each project keeps a stable drawing
 * instead of a random one, and adding an image later is a single field.
 */

interface Props {
  label: string;
  caption?: string;
  className?: string;
  /** Rendered aspect ratio, width / height. */
  ratio?: number;
  tone?: "default" | "accent";
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export default function TechPlate({
  label,
  caption,
  className = "",
  ratio = 16 / 10,
  tone = "default",
}: Props) {
  const seed = hash(label);
  const height = 100;
  const width = Math.round(height * ratio);

  // A short deterministic series, 12 points, sitting between 22 and 78.
  const points = Array.from({ length: 12 }, (_, i) => {
    const wave = Math.sin((seed % 97) / 13 + i * 0.8) * 18;
    const jitter = ((seed >> (i % 12)) % 11) - 5;
    const y = 50 - wave - jitter;
    return { x: (i / 11) * width, y: Math.max(22, Math.min(78, y)) };
  });

  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const accent = tone === "accent" ? "var(--os-accent)" : "var(--os-border-strong)";

  return (
    <div
      className={`relative overflow-hidden border border-[var(--os-border)] bg-[var(--os-surface-2)] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        {Array.from({ length: 7 }, (_, i) => (
          <line
            key={`v-${i}`}
            x1={(i / 6) * width}
            y1={0}
            x2={(i / 6) * width}
            y2={height}
            stroke="var(--os-border)"
            strokeWidth={0.25}
            opacity={0.55}
          />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={(i / 4) * height}
            x2={width}
            y2={(i / 4) * height}
            stroke="var(--os-border)"
            strokeWidth={0.25}
            opacity={0.55}
          />
        ))}
        <path d={path} fill="none" stroke={accent} strokeWidth={0.8} />
        {points.map((p, i) =>
          i % 3 === 0 ? (
            <rect
              key={`p-${i}`}
              x={p.x - 0.9}
              y={p.y - 0.9}
              width={1.8}
              height={1.8}
              fill="var(--os-accent)"
            />
          ) : null
        )}
      </svg>

      <div className="absolute inset-0 flex flex-col justify-between p-3">
        <span className="meta text-[9px] tracking-[0.22em] uppercase text-[var(--os-faint)]">
          {label}
        </span>
        {caption ? (
          <span className="font-mono text-[9px] leading-tight text-[var(--os-muted)]">
            {caption}
          </span>
        ) : null}
      </div>
    </div>
  );
}
