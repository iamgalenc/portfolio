import { useEffect, useRef, useState } from "react";

// Each row is a five-bit scanline in the terminal wordmark.
const glyphs = [
  [0,0,15,16,16,16,15], [0,0,14,17,31,16,15], [0,0,30,17,17,17,17],
  [8,8,30,8,8,8,7], [0,0,23,24,16,16,16], [4,0,4,4,4,4,4],
  [0,0,30,17,17,17,17], [14,17,17,17,17,17,14], [15,16,16,14,1,1,30],
  [0,0,0,0,0,0,31],
];

export default function TerminalBanner() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [uptime, setUptime] = useState("00:00:00");
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#eeede9";
      glyphs.forEach((rows, x) => rows.forEach((bits, y) => {
        for (let column = 0; column < 5; column++) {
          if (bits & (16 >> column)) ctx.fillRect((x * 6 + column) * 8, y * 8, 7.5, 7.5);
        }
      }));
    }
    const tick = () => setUptime(new Date(performance.now()).toISOString().slice(11, 19));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="shell-banner">
      <div className="shell-brand">
        <canvas ref={canvas} width={472} height={56} aria-label="centrinOS" />
        <dl><dt>USER</dt><dd>galen</dd><dt>ENV</dt><dd>portfolio</dd><dt>UPTIME</dt><dd>{uptime}</dd></dl>
      </div>
      <p>Galen Centrino’s workspace for<br />data science, visualization and moving image.</p>
      <div className="shell-help">
        <span>&gt; help</span>
        <dl>
          <dt>work</dt><dd>browse selected projects</dd>
          <dt>about</dt><dd>profile and background</dd>
          <dt>contact</dt><dd>get in touch</dd>
          <dt>clear</dt><dd>clear terminal</dd>
        </dl>
      </div>
    </div>
  );
}
