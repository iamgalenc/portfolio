"use client";

import { useEffect, useRef, useState } from "react";
import { Box, RotateCcw, Move } from "lucide-react";

type Point = [number, number, number];
const TAU = Math.PI * 2;
const rings = 100;
const sides = 16;
const startView = { x: -0.38, y: 0.16 };
function center(t: number): Point {
  const r = 1.55 + 0.72 * Math.cos(3 * t);
  return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.93 * Math.sin(3 * t)];
}
function unit([x, y, z]: Point): Point {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}
function cross(a: Point, b: Point): Point {
  return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
}

// Parallel rings along a trefoil, stitched into quads for the plotter.
const vertices: Point[] = [];
for (let i = 0; i < rings; i++) {
  const t = TAU * i / rings;
  const p = center(t);
  const next = center(t + 0.001);
  const tangent = unit([next[0]-p[0], next[1]-p[1], next[2]-p[2]]);
  const normal = unit(cross(tangent, [0, 0, 1]));
  const binormal = cross(tangent, normal);
  for (let j = 0; j < sides; j++) {
    const angle = TAU * j / sides;
    vertices.push(p.map((v, k) => v + 0.49 * (Math.cos(angle)*normal[k] + Math.sin(angle)*binormal[k])) as Point);
  }
}
const faces = vertices.map((_, k) => {
  const row = Math.floor(k / sides);
  const col = k % sides;
  const next = (row + 1) % rings;
  return [k, row*sides + (col+1)%sides, next*sides + (col+1)%sides, next*sides+col];
});

export default function MeshViewport() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const angles = useRef({ ...startView });
  const repaint = useRef<() => void>(() => {});
  const [wire, setWire] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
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
      const scale = Math.min(w/5.85, h/5.65);
      const projected = vertices.map(([a, b, c]): Point => {
        const u = a*Math.cos(y) + c*Math.sin(y);
        const v = c*Math.cos(y) - a*Math.sin(y);
        const up = b*Math.cos(x) - v*Math.sin(x);
        const depth = b*Math.sin(x) + v*Math.cos(x);
        return [w/2 + (u*0.966 - up*0.259)*scale, h/2 - (up*0.966 + u*0.259)*scale, depth];
      });
      const sorted = faces.map(f => ({ f, depth: f.reduce((n, k) => n + projected[k][2], 0) / 4 }))
        .sort((a,b) => a.depth-b.depth);
      ctx.lineJoin = "round";
      ctx.lineWidth = wire ? 0.85 : 0.8;
      for (const { f, depth } of sorted) {
        const light = Math.max(0, Math.min(1, (depth + 1.8)/3.6));
        ctx.fillStyle = wire ? "#dedfdc" : `rgb(${Math.round(191+63*light)},${Math.round(57+47*light)},${Math.round(25+32*light)})`;
        ctx.strokeStyle = wire ? "#2c302e" : "#53291f";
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
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
    repaint.current = schedule;
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    draw();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [wire]);

  return (
    <section className="plot" aria-label="Interactive trefoil model">
      <div className="plot-meta"><span><Box size={15} /> trefoil.mesh</span><span>Orthographic</span></div>
      <canvas ref={canvas} tabIndex={0} aria-label="Rotate trefoil with the arrow keys or by dragging"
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
      <div className="plot-tools"><span><Move size={14} /> Drag to rotate</span><div>
        <button aria-pressed={wire} onClick={() => setWire(!wire)}>Wireframe</button>
        <button aria-label="Reset model angle" title="Reset model angle" onClick={() => { angles.current = { ...startView }; repaint.current(); }}><RotateCcw size={15} /></button>
      </div></div>
    </section>
  );
}
