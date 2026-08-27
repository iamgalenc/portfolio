"use client";

import { useEffect, useRef } from "react";

interface AsciiWaveWallpaperProps {
  intensity?: "low" | "medium" | "high";
  reducedMotion?: boolean;
}

export default function AsciiWaveWallpaper({
  intensity = "medium",
  reducedMotion = false,
}: AsciiWaveWallpaperProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;

    const speed =
      reducedMotion ? 0 : intensity === "low" ? 0.008 : intensity === "high" ? 0.024 : 0.015;

    function resize() {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // ASCII characters ordered by density/luminance
    const ASCII_CHARS = [" ", "·", ".", ":", "-", "=", "+", "*", "%", "#", "@", "█"];

    function render() {
      if (!ctx || !canvas) return;

      time += speed;

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Clear with dark OS background
      ctx.fillStyle = "#030303";
      ctx.fillRect(0, 0, width, height);

      // Grid settings
      const cols = Math.floor(width / 22);
      const rows = Math.floor(height / 20);
      const cellW = width / cols;
      const cellH = height / rows;

      ctx.font = '13px "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const xNorm = (c / cols) * 2 - 1;
          const yNorm = (r / rows) * 2 - 1;

          // Multi-layer sine/cosine wave equations
          const distFromCenter = Math.sqrt(xNorm * xNorm + yNorm * yNorm);
          const wave1 = Math.sin(xNorm * 4 + time * 1.5 + mouseY * 2);
          const wave2 = Math.cos(yNorm * 5 - time * 1.2 + mouseX * 2);
          const wave3 = Math.sin((xNorm + yNorm) * 3 + time * 2);
          const ripple = Math.sin(distFromCenter * 8 - time * 3) * 0.5;

          const combinedElevation = (wave1 + wave2 + wave3 + ripple) / 3.5; // range roughly -1 to 1

          // Map elevation to ASCII index
          const normalized = Math.max(0, Math.min(1, (combinedElevation + 1) / 2));
          const charIndex = Math.floor(normalized * (ASCII_CHARS.length - 1));
          const char = ASCII_CHARS[charIndex];

          if (char !== " ") {
            const posX = c * cellW + cellW / 2;
            // Isometric perspective offset based on elevation
            const posY = r * cellH + cellH / 2 + combinedElevation * 12;

            // Color gradient from deep graphite to bright white on peaks
            if (combinedElevation > 0.45) {
              ctx.fillStyle = `rgba(255, 255, 255, ${0.7 + combinedElevation * 0.3})`;
            } else if (combinedElevation > 0.1) {
              ctx.fillStyle = `rgba(216, 216, 216, ${0.4 + combinedElevation * 0.4})`;
            } else if (combinedElevation > -0.2) {
              ctx.fillStyle = `rgba(158, 158, 158, ${0.25 + (combinedElevation + 0.2) * 0.3})`;
            } else {
              ctx.fillStyle = `rgba(96, 96, 96, ${0.15 + (combinedElevation + 1) * 0.1})`;
            }

            ctx.fillText(char, posX, posY);
          }
        }
      }

      // Draw subtle horizon wave lines in bitmap wireframe style
      ctx.lineWidth = 1;
      for (let w = 0; w < 4; w++) {
        const lineTime = time * 0.8 + w * 1.4;
        ctx.beginPath();
        const alpha = 0.08 + w * 0.03;
        ctx.strokeStyle = `rgba(205, 205, 205, ${alpha})`;

        for (let x = 0; x <= width; x += 16) {
          const xProgress = (x / width) * 4;
          const yWave =
            height * 0.6 +
            Math.sin(xProgress * 3 + lineTime) * 35 +
            Math.cos(xProgress * 2 - lineTime * 0.6) * 20 +
            w * 40;

          if (x === 0) {
            ctx.moveTo(x, yWave);
          } else {
            ctx.lineTo(x, yWave);
          }
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity, reducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        className="h-full w-full block"
        style={{ filter: "contrast(1.15) brightness(0.95)" }}
      />
      {/* CRT Scanline & vignette overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.45)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-35" />
    </div>
  );
}
