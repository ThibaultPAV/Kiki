import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const flakeCount = width < 640 ? 28 : 48;
    const flakes: Flake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.1 + Math.random() * 2.1,
      speedY: 0.25 + Math.random() * 0.55,
      driftX: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.3 + Math.random() * 0.7,
    }));

    const stars: Star[] = Array.from({ length: width < 640 ? 26 : 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.8,
      radius: 0.7 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.016,
    }));

    let animationId = 0;
    let tick = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (const star of stars) {
        const twinkle =
          0.2 + 0.55 * (0.5 + 0.5 * Math.sin(star.phase + tick * star.speed));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 206, 138, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }

      for (const flake of flakes) {
        if (!prefersReducedMotion) {
          flake.y += flake.speedY;
          flake.x += Math.sin(flake.phase + tick * 0.008) * flake.driftX;

          if (flake.y > height + 8) {
            flake.y = -8;
            flake.x = Math.random() * width;
          }
          if (flake.x > width + 8) {
            flake.x = -8;
          } else if (flake.x < -8) {
            flake.x = width + 8;
          }
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 236, 215, ${(flake.alpha * 0.58).toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
