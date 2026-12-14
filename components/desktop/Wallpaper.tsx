import { useEffect, useRef } from "react";

export default function Wallpaper() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const draw = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      const width = element.clientWidth, height = element.clientHeight;
      if (!width || !height) return;
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.lineWidth = .7;
      context.strokeStyle = "#605f5c52";
      for (const offset of [0, 19]) {
        context.beginPath();
        context.moveTo(-20, height * .7 + offset);
        context.bezierCurveTo(width * .13, height * .48, width * .32, height * .51 + offset, width * .43, height * .22 + offset);
        context.bezierCurveTo(width * .52, -10 + offset, width * .64, 30 + offset, width * .68, -40);
        context.stroke();
      }
      context.strokeStyle = "#454744aa";
      for (const [x, y] of [[.035,.63],[.047,.82],[.529,.07],[.976,.05],[.5,.17],[.625,.17]]) {
        context.beginPath();
        context.moveTo(x * width - 4, y * height);
        context.lineTo(x * width + 4, y * height);
        context.moveTo(x * width, y * height - 4);
        context.lineTo(x * width, y * height + 4);
        context.stroke();
      }
      context.setLineDash([2,3]);
      context.beginPath();
      context.moveTo(.5 * width, .17 * height);
      context.lineTo(.625 * width, .17 * height);
      context.stroke();
      context.setLineDash([]);
      context.translate(.915 * width, .6 * height);
      context.scale(width / 1672, height / 830);
      context.lineWidth = 1.1;
      const outline = new Path2D("M23 22 C-7 10 -2 55 14 57 C42 60 15 81 23 105 C32 131 62 112 59 137 C54 182 117 195 90 148 C76 127 120 141 91 106 C70 85 105 68 77 44 C54 25 38 58 35 36 Q34 21 23 22 Z M38 154 A16 16 0 1 0 6 154 A16 16 0 1 0 38 154");
      context.stroke(outline);
    };
    const observer = new ResizeObserver(draw);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <canvas ref={canvas} className="paper-lines" aria-hidden="true" />;
}
