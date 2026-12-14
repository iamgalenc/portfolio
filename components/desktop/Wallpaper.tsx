"use client";

import { useEffect, useRef } from "react";
import { createLantern } from "./lantern";
import { useOS } from "@/lib/os-context";

export default function Wallpaper() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { settings: { reducedMotion, animationIntensity } } = useOS();

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const phase = Math.random() * Math.PI * 2;
    const speed = { low: .12, medium: .24, high: .42 }[animationIntensity];
    const lantern = createLantern();
    const frequency = 5 + Math.random() * 4;
    let width = 0, height = 0, last = 0, frame = 0;
    let ink = getComputedStyle(el).color;
    const draw = (now: number) => {
      if (!width || !height) return;
      const t = reducedMotion ? phase : phase + now * .001 * speed;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = ink;
      ctx.lineWidth = .8;
      const cross = (x: number, y: number) => {
        ctx.beginPath();
        ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
        ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4);
        ctx.stroke();
      };
      // Adjacent contours share a wave field but drift at different depths.
      for (let family = 0; family < 2; family++) {
        const yAt = (u: number, n: number) => height * (
          .71 + family * .86 - u * 1.14 +
          .11 * Math.sin(frequency * u + t + family) +
          .04 * Math.cos(u * 14 - t * 1.4 + n * .3) +
          n * (.043 + .013 * Math.cos(t + u * 7))
        );
        for (let n = -3; n <= 3; n++) {
          ctx.globalAlpha = n === 0 ? .34 : .19 - Math.abs(n) * .035;
          ctx.beginPath();
          for (let x = 0; x < width + 6; x += 6) ctx.lineTo(x, yAt(x / width, n));
          ctx.stroke();
        }
        ctx.globalAlpha = .7;
        for (let i = 0; i < 5; i++) {
          const u = ((t * .085 + i / 5) % 1);
          cross(width * u, yAt(u, 0));
        }
      }
      const a = width * (.5 + .04 * Math.cos(t)), b = width * .626;
      const y = height * (.145 + .04 * Math.sin(t));
      ctx.setLineDash([2, 4]);
      ctx.beginPath(); ctx.moveTo(a,y); ctx.lineTo(b,y); ctx.stroke();
      ctx.setLineDash([]);
      cross(a,y); cross(b,y);
      cross(width * .973, height * .05);
      // A second mesh fits in the desktop margin to the right of Contact.
      if (width < 1000 || height < 470) return;
      const compact = window.innerHeight <= 690;
      const centerX = width * (compact ? .959 : .952);
      const scale = Math.min(width * (compact ? .0175 : .0215), height * .068);
      const sin = Math.sin(t), cos = Math.cos(t);
      const line = (around: boolean, fixed: number, steps: number) => {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const a = i * Math.PI * 2 / steps;
          const [x, y, z] = around ? lantern(a, fixed, t) : lantern(fixed, a, t);
          const depth = x * sin + z * cos;
          ctx.lineTo(centerX + (x * cos - z * sin) * scale,
            height * .73 - (y * 1.24 + depth * .27) * scale);
        }
        ctx.stroke();
      };
      ctx.lineWidth = .72;
      ctx.globalAlpha = .45;
      for (let i = 0; i < 16; i++) line(false, i * Math.PI / 8, 48);
      ctx.globalAlpha = .65;
      for (let i = -6; i <= 6; i++) line(true, i * Math.PI / 12, 72);
    };
    const resize = () => {
      width = el.clientWidth;
      height = el.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.5);
      el.width = Math.round(width * ratio);
      el.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    };
    const tick = (now: number) => {
      if (now - last >= 40) { draw(now); last = now; }
      frame = requestAnimationFrame(tick);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    const theme = new MutationObserver(() => {
      ink = getComputedStyle(el).color;
      draw(performance.now());
    });
    theme.observe(document.documentElement, { attributes:true, attributeFilter:["data-theme"] });
    if (!reducedMotion) frame = requestAnimationFrame(tick);
    return () => { observer.disconnect(); theme.disconnect(); cancelAnimationFrame(frame); };
  }, [animationIntensity, reducedMotion]);

  return <canvas ref={canvas} className="paper-lines" aria-hidden="true" />;
}
