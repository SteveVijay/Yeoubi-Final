import { useEffect, useRef } from "react";
import { CHRISTMAS_MODE } from "@/config/site";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  warm: boolean;
}

/**
 * Quiet editorial winter atmosphere.
 * Renders subtle drifting frost specks & soft winter zenith glow across the viewport.
 * Pointer-events are disabled so it never intercepts clicks or scrolling.
 */
export function WinterAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!CHRISTMAS_MODE) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Subtle, sparse particle count proportional to screen width
    const count = Math.min(Math.max(Math.floor(width / 28), 26), 55);
    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.9,
      vy: 0.22 + Math.random() * 0.48,
      vx: (Math.random() - 0.5) * 0.14,
      swayAmp: 0.18 + Math.random() * 0.35,
      swaySpeed: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.32,
      warm: Math.random() > 0.78,
    }));

    let tick = 0;

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(tick * f.swaySpeed + f.phase) * f.swayAmp;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

        if (f.r > 1.8) {
          // Soft bokeh winter light speck
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
          const color = f.warm ? "245, 226, 214" : "228, 238, 248";
          grad.addColorStop(0, `rgba(${color}, ${f.alpha})`);
          grad.addColorStop(1, `rgba(${color}, 0)`);
          ctx.fillStyle = grad;
          ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = f.warm
            ? `rgba(245, 226, 214, ${f.alpha})`
            : `rgba(232, 240, 250, ${f.alpha})`;
        }

        ctx.fill();
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (!CHRISTMAS_MODE) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {/* Subtle cool winter zenith vignette */}
      <div
        className="absolute inset-x-0 top-0 h-56 opacity-35"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(210, 226, 242, 0.14), transparent 70%)",
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
