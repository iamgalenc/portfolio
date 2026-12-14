"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Shuffle, Maximize, RotateCcw } from "@/components/DotIcons";
import { createLantern } from "./lantern";
import { useOS } from "@/lib/os-context";

type Point = [number, number, number];
const TAU = Math.PI * 2;
const rings = 104;
const sides = 16;
const startView = { x: -0.38, y: 0.16 };
function unit([x, y, z]: Point): Point {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}
function cross(a: Point, b: Point): Point {
  return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
}

// A single periodic grid lets unrelated surfaces morph without splitting seams.
const families = ["Knot", "Ribbon", "Bloom", "Coil", "Shell", "Lantern"] as const;
function generate(previous = -1, requested?: number) {
  const family = requested ?? (previous < 0 ? Math.floor(Math.random() * families.length)
    : (previous + 1 + Math.floor(Math.random() * (families.length - 1))) % families.length);
  const between = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
  const phase = between(0, TAU);
  const folds = Math.floor(between(3, 8));
  const twist = Math.floor(between(1, 5));
  const amplitude = between(.35, .78);
  const thickness = between(.25, .5);
  const [p, q] = [[2,3],[2,5],[3,4],[3,5]][Math.floor(Math.random()*4)];
  const wave = Math.floor(between(7, 13));
  const lantern = families[family] === "Lantern" ? createLantern() : null;
  const vertices: Point[] = [];
  function center(t: number): Point {
    const theta = family === 0 ? p*t : t;
    const phi = (family === 0 ? q : family === 3 ? wave : folds) * t + phase;
    const radius = 1.4 + (family === 1 ? .17 : amplitude) * Math.cos(phi);
    const z = (family === 1 ? .95 : amplitude) * Math.sin(phi) + .26 * Math.sin(2*t + phase);
    return [radius * Math.cos(theta), radius * Math.sin(theta), z];
  }
  let extent = 0;
  for (let i = 0; i < rings; i++) {
    const t = TAU * i / rings;
    const pos = center(t), next = center(t + .001);
    const tangent = unit([next[0]-pos[0], next[1]-pos[1], next[2]-pos[2]]);
    const normal = unit(cross(tangent, [0, 0, 1]));
    const binormal = cross(tangent, normal);
    for (let j = 0; j < sides; j++) {
      const a = TAU * j / sides;
      let point: Point;
      if (lantern) {
        point = lantern(t, a);
      } else if (family === 2 || family === 4) {
        const lobe = Math.sin(folds*t + twist*a + phase);
        const radius = family === 2 ? 1.1 + .65*Math.cos(a) + amplitude*lobe
          : 1.15 + (.82 + .19*lobe)*Math.cos(a);
        const z = family === 2 ? .65*Math.sin(a) + .42*Math.cos(folds*t + a)
          : Math.sin(a) + amplitude*Math.sin(2*t + phase) + .24*lobe;
        point = [radius*Math.cos(t), radius*Math.sin(t), z];
      } else {
        const tube = family === 3 ? .19 : thickness * (1 + .26*Math.sin(t*folds + phase));
        const u = (family === 1 ? .84 : tube) * Math.cos(a);
        const v = (family === 1 ? .1 : tube) * Math.sin(a);
        const roll = family === 1 ? t * twist : 0;
        const x = u*Math.cos(roll) - v*Math.sin(roll);
        const y = v*Math.cos(roll) + u*Math.sin(roll);
        point = pos.map((value, k) => value + x*normal[k] + y*binormal[k]) as Point;
      }
      extent = Math.max(extent, Math.hypot(...point));
      vertices.push(point);
    }
  }
  for (const point of vertices) for (let k=0; k<3; k++) point[k] *= 2.45 / extent;
  return { family, vertices };
}
const faces = Array.from({ length: rings * sides }, (_, k) => {
  const row = Math.floor(k / sides);
  const col = k % sides;
  const next = (row + 1) % rings;
  return [k, row*sides + (col+1)%sides, next*sides + (col+1)%sides, next*sides+col];
});

type Model = ReturnType<typeof generate>;
export default function MeshViewport({ onMaximize }: { onMaximize: () => void }) {
  const [name, setName] = useState("");
  const [seed, setSeed] = useState(0);
  const requested = useRef<number | undefined>(undefined);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const angles = useRef({ ...startView });
  const repaint = useRef<() => void>(() => {});
  const [wire, setWire] = useState(true);
  const { settings, windows } = useOS();
  const visible = windows.some(win => win.app === "viewer" && !win.minimized);
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const reduced = settings.reducedMotion;
  const playing = playOverride ?? !reduced;
  const model = useRef<{ from: Model; to: Model; elapsed: number; seed: number } | null>(null);

  useEffect(() => { setPlayOverride(null); }, [reduced]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    if (!model.current || model.current.seed !== seed) {
      const from = generate(model.current?.from.family, requested.current);
      requested.current = undefined;
      model.current = { from, to: generate(from.family), elapsed: 0, seed };
    }
    const shape = model.current;
    setName(families[shape.from.family]);
    function draw() {
      if (!el || !ctx) return;
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (el.width !== Math.round(w*dpr) || el.height !== Math.round(h*dpr)) {
        el.width = Math.round(w*dpr);
        el.height = Math.round(h*dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const { x, y } = angles.current;
      const scale = Math.min(w, h) / 5.5;
      const t = Math.max(0, (shape.elapsed - 5) / 3);
      const blend = t * t * (3 - 2 * t);
      const projected = shape.from.vertices.map(([ax, ay, az], index): Point => {
        const [bx, by, bz] = shape.to.vertices[index];
        const a = ax + (bx - ax) * blend;
        const b = ay + (by - ay) * blend;
        const c = az + (bz - az) * blend;
        const u = a*Math.cos(y) + c*Math.sin(y);
        const v = c*Math.cos(y) - a*Math.sin(y);
        const up = b*Math.cos(x) - v*Math.sin(x);
        const depth = b*Math.sin(x) + v*Math.cos(x);
        return [w/2 + (u*0.966 - up*0.259)*scale, h/2 - (up*0.966 + u*0.259)*scale, depth];
      });
      const sorted = faces.map(f => ({ f, depth: f.reduce((n, k) => n + projected[k][2], 0) / 4 }))
        .sort((a,b) => a.depth-b.depth);
      ctx.lineJoin = "round";
      ctx.lineWidth = wire ? Math.min(1, .42 + scale * .002) : .7;
      for (const { f, depth } of sorted) {
        const light = Math.max(0, Math.min(1, (depth + 1.8)/3.6));
        ctx.fillStyle = wire ? "#232425" : `rgb(${Math.round(191+63*light)},${Math.round(57+47*light)},${Math.round(25+32*light)})`;
        ctx.strokeStyle = wire ? `rgba(245,244,236,${.26 + .66*light})` : "#53291f";
        ctx.beginPath();
        f.forEach((k,i) => {
          const [px,py] = projected[k];
          if (i) ctx.lineTo(px,py); else ctx.moveTo(px,py);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    let frame = 0;
    let last = 0;
    let inView = true;
    function tick(now: number) {
      frame = 0;
      if (!visible || document.hidden || !inView) { last = 0; return; }
      const running = playing;
      if (!last || now - last >= 1000 / 30 || !running) {
        const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
        if (running && !drag.current) {
          angles.current.y += dt * 0.31;
          shape.elapsed += dt;
          if (shape.elapsed >= 8) {
            shape.elapsed -= 8;
            shape.from = shape.to;
            shape.to = generate(shape.from.family);
            setName(families[shape.from.family]);
          }
        }
        draw();
        last = now;
      }
      if (running) schedule();
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(tick); }
    repaint.current = schedule;
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    const intersection = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; schedule(); });
    intersection.observe(el);
    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      cancelAnimationFrame(frame);
    };
  }, [wire, playing, visible, seed]);

  return (
    <section className="mesh-viewer" aria-label="Procedural mesh viewer">
      <div className="mesh-scene">
        <canvas ref={canvas} tabIndex={0} aria-label="Rotate model with the arrow keys or by dragging"
          onKeyDown={e => {
            const delta: Record<string, [number,number]> = { ArrowLeft: [0,-0.12], ArrowRight: [0,0.12], ArrowUp: [-0.12,0], ArrowDown: [0.12,0] };
            if (!delta[e.key]) return;
            e.preventDefault();
            angles.current.x += delta[e.key][0]; angles.current.y += delta[e.key][1]; repaint.current();
          }}
          onPointerDown={e => { drag.current = { x:e.clientX, y:e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={e => {
            if (!drag.current) return;
            angles.current.y += (e.clientX-drag.current.x)*0.012;
            angles.current.x += (e.clientY-drag.current.y)*0.012;
            drag.current = { x:e.clientX, y:e.clientY }; repaint.current();
          }}
          onLostPointerCapture={() => { drag.current = null; }}
        />
        <div className="mesh-label">
          <label>
            <strong>{name}</strong>
            <select aria-label="Procedural form" value={name} onChange={event => {
              requested.current = event.target.selectedIndex;
              setSeed(value => value + 1);
            }}>
              {families.map(family => <option key={family}>{family}</option>)}
            </select>
          </label>
          <span>{wire ? "Wireframe" : "Solid"}</span>
        </div>
      </div>
      <div className="mesh-toolbar">
        <button aria-label="Generate new form" title="Generate new form" onClick={() => setSeed(value => value + 1)}><Shuffle /></button>
        <button aria-label={playing ? "Pause animation" : "Play animation"} title={playing ? "Pause animation" : "Play animation"} onClick={() => setPlayOverride(!playing)}>
          {playing ? <Pause /> : <Play />}
        </button>
        <button aria-pressed={wire} onClick={() => setWire(!wire)}>{wire ? "Solid" : "Wire"}</button>
        <button title="Reset view" aria-label="Reset view" onClick={() => { angles.current = { ...startView }; repaint.current(); }}><RotateCcw /></button>
        <button title="Toggle full view" aria-label="Toggle full view" onClick={onMaximize}><Maximize /></button>
      </div>
    </section>
  );
}
