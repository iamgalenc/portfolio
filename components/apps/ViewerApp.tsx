"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Layers, Maximize, RotateCcw } from "lucide-react";
import { useOS } from "@/lib/os-context";

type Point = [number, number];
const defaultAngle = Math.PI / 4;

function city(ctx: CanvasRenderingContext2D, angle: number, elevation: number, layers: boolean, miniature: boolean) {
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const project = (x: number, y: number, z: number): Point =>
    [(x * cos - y * sin) * 36, (x * sin + y * cos) * elevation * 36 - z * 29 + 74];
  function path(points: Point[], color: string, fill?: string) {
    ctx.beginPath();
    points.forEach(([x,y], index) => index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  ctx.lineJoin = "round";
  ctx.lineWidth = miniature ? 2 : 0.8;
  const white = "#dfdfdb";
  const orange = miniature ? white : "#ff633f";
  const base = { x: 0, y: 0, w: 3, d: 6.8, h: .19, floors: 1 };
  const blocks = [
    { x: 0, y: 2.16, w: 2.7, d: 1.85, h: 2.82, floors: 2 },
    { x: 0.5, y: 0.5, w: 1.18, d: 1.04, h: 1.2, floors: 1 },
    { x: -.62, y: -.34, w: 1.9, d: 1.03, h: 1.65, floors: 1 },
    { x: 0, y: -2.19, w: 2.72, d: 1.66, h: 5.6, floors: 18 },
  ];
  blocks.sort((a,b) => (a.x-b.x)*sin + (a.y-b.y)*cos);
  for (const block of [base, ...blocks]) {
    const { x, y, w, d, h, floors } = block;
    const accent = floors === 18;
    const outline = accent ? orange : white;
    const corners = [[-1,-1],[1,-1],[1,1],[-1,1]];
    const ring = (height: number) => corners.map(([a,b]) => project(x + a*w/2, y + b*d/2, height));
    const bottom = block === base ? 0 : base.h;
    const top = bottom + h;
    const near = ring(bottom), far = ring(top);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const normal = (corners[i][0]+corners[j][0])*sin + (corners[i][1]+corners[j][1])*cos;
      if (normal <= 0) continue;
      const shading = i % 2 ? "#242526" : "#1b1c1e";
      path([near[i], near[j], far[j], far[i]], outline, shading);
      if (!layers) continue;
      for (let level = 1; level < floors; level++) {
        const height = bottom + h*level/floors;
        const row = ring(height);
        path([row[i], row[j]], accent && !miniature && level % 6 ? "#c45135" : outline);
        if (level % 6 === 0 || floors === 2) {
          const seam = ring(height + .12);
          path([seam[i], seam[j]], outline);
        }
      }
    }
    path(far, outline, accent && !miniature ? "#382621" : "#262729");
  }
}

function study(ctx: CanvasRenderingContext2D, variant: number) {
  ctx.strokeStyle = "#bcbfbc";
  ctx.lineWidth = 1.4;
  for (let row = -16; row <= 16; row++) {
    ctx.beginPath();
    for (let column = -42; column <= 42; column++) {
      const x = column / 13, y = row / 8;
      const height = Math.exp(-0.46 * (x*x+y*y));
      let u = column * 5, v = row * 5 - height * 115 + 44;
      if (variant === 1) {
        v = row * 6 + Math.cos(x + y) * 42 + Math.sin(x * 2 - y) * 18;
      } else if (variant === 2) {
        const t = column * Math.PI / 42;
        const radius = 87 + 33 * Math.cos(3*t) + row * 1.75;
        u = radius * Math.cos(2*t);
        v = radius * Math.sin(2*t) * .8 + 24 * Math.sin(3*t);
      }
      if (column === -42) ctx.moveTo(u,v);
      else ctx.lineTo(u,v);
    }
    ctx.stroke();
  }
}

function Model({ variant = 0, angle = defaultAngle, elevation = Math.sqrt(1/3), layers = true, miniature = false }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const draw = () => {
      const width = el.clientWidth, height = el.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(width * ratio);
      el.height = Math.round(height * ratio);
      const scale = Math.min(width / 395, height / 326) * ratio;
      ctx.setTransform(scale, 0, 0, scale, el.width * .5, el.height * .53);
      if (variant === 0) city(ctx, angle, elevation, layers, miniature);
      else study(ctx, variant);
    };
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    draw();
    return () => observer.disconnect();
  }, [angle, elevation, layers, miniature, variant]);
  return <canvas ref={canvas} aria-hidden="true" />;
}

export function ProjectArt({ index }: { index: number }) {
  return <span className="project-art"><Model variant={index % 4} miniature /></span>;
}

export default function ViewerApp() {
  const { windows, toggleMaximize } = useOS();
  const viewer = windows.find(win => win.app === "viewer");
  const [angle, setAngle] = useState(defaultAngle);
  const [layers, setLayers] = useState(true);
  const [plan, setPlan] = useState(false);
  const drag = useRef<number | null>(null);
  return (
    <div className="iso-viewer">
      <div className="iso-scene" tabIndex={0} aria-label="Isometric city model. Drag or use left and right arrows to rotate."
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            setAngle(value => value + (event.key === "ArrowLeft" ? -.1 : .1));
          }
        }}
        onPointerDown={event => { drag.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={event => {
          if (drag.current === null) return;
          const delta = event.clientX - drag.current;
          drag.current = event.clientX;
          setAngle(value => value + delta * .012);
        }}
        onLostPointerCapture={() => { drag.current = null; }}>
        <Model angle={angle} elevation={plan ? .22 : Math.sqrt(1/3)} layers={layers} />
        <div className="iso-label"><strong>City study</strong><span>Wireframe</span></div>
        {layers && <span className="iso-height">18 floors</span>}
      </div>
      <div className="iso-toolbar">
        <button title="Rotate a quarter turn" aria-label="Rotate a quarter turn" onClick={() => setAngle(value => value + Math.PI/2)}><Box /></button>
        <button title="Show floor lines" aria-label="Show floor lines" aria-pressed={layers} onClick={() => setLayers(!layers)}><Layers /></button>
        <button onClick={() => setPlan(!plan)} title="Switch projection">{plan ? "Elevation" : "Isometric"}</button>
        <button title="Reset view" aria-label="Reset view" onClick={() => { setAngle(defaultAngle); setPlan(false); setLayers(true); }}><RotateCcw /></button>
        <button title="Toggle full view" aria-label="Toggle full view" onClick={() => viewer && toggleMaximize(viewer.id)}><Maximize /></button>
      </div>
    </div>
  );
}
