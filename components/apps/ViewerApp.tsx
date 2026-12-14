"use client";

import { useEffect, useRef } from "react";
import MeshViewport from "@/components/desktop/MeshViewport";
import { useOS } from "@/lib/os-context";

function study(ctx: CanvasRenderingContext2D, variant: number) {
  ctx.strokeStyle = "#bcbfbc";
  ctx.lineWidth = 1.4;
  for (let row = -16; row <= 16; row++) {
    ctx.beginPath();
    for (let column = -42; column <= 42; column++) {
      const x = column / 13, y = row / 8;
      const height = Math.exp(-0.46 * (x*x+y*y));
      let u = column * 5, v = row * 5 - height * 115 + 44;
      if (variant === 0) {
        v = row * 6 - 68 * Math.sin(x * 2 + y) * height;
      } else if (variant === 1) {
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

function Model({ variant }: { variant: number }) {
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
      study(ctx, variant);
    };
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    draw();
    return () => observer.disconnect();
  }, [variant]);
  return <canvas ref={canvas} aria-hidden="true" />;
}

export function ProjectArt({ index }: { index: number }) {
  return <span className="project-art"><Model variant={index % 4} /></span>;
}

export default function ViewerApp() {
  const { windows, toggleMaximize } = useOS();
  const viewer = windows.find(win => win.app === "viewer");
  return <MeshViewport onMaximize={() => viewer && toggleMaximize(viewer.id)} />;
}
