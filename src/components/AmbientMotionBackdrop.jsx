import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export function AmbientMotionBackdrop({
  showToggle = true,
  className = '',
  children,
  variant = 'navy-emerald',
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    tick: 0,
    particles: Array.from({ length: 28 }, (_, idx) => ({
      x: (idx * 97) % 1200,
      y: (idx * 61) % 600,
      r: (idx % 3) + 1.5,
      vx: ((idx % 5) - 2) * 0.16 + 0.1,
      vy: ((idx % 4) - 1.5) * 0.12,
      gold: idx % 4 === 0,
    })),
  });
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    let animId;
    let cachedGrad = null;

    const buildGradient = (w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      if (variant === 'careers') {
        grad.addColorStop(0, '#071529');
        grad.addColorStop(0.55, '#0B1F3A');
        grad.addColorStop(1, '#115E59');
      } else {
        grad.addColorStop(0, '#0B1F3A');
        grad.addColorStop(0.5, '#123154');
        grad.addColorStop(1, '#0F766E');
      }
      cachedGrad = grad;
    };

    const resize = () => {
      if (!parent) return;
      const w = parent.clientWidth || 1200;
      const h = parent.clientHeight || 460;
      canvas.width = w;
      canvas.height = h;
      buildGradient(w, h);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' && parent ? new ResizeObserver(resize) : null;
    if (ro && parent) ro.observe(parent);
    window.addEventListener('resize', resize);

    const draw = () => {
      const { width, height } = canvas;
      const { particles } = stateRef.current;
      const t = stateRef.current.tick;

      ctx.fillStyle = cachedGrad || '#0B1F3A';
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural wave curves
      ctx.save();
      for (let w = 0; w < 3; w += 1) {
        ctx.beginPath();
        ctx.strokeStyle =
          w === 2 ? 'rgba(201, 150, 59, 0.18)' : 'rgba(56, 189, 248, 0.13)';
        ctx.lineWidth = 1.5;
        for (let x = 0; x <= width; x += 32) {
          const y =
            height * (0.35 + w * 0.16) +
            Math.sin(x * 0.005 + t * 0.015 + w * 1.4) * 30;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Network dots & subtle connecting segments
      particles.forEach((p, idx) => {
        if (isPlaying) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? 'rgba(201, 150, 59, 0.55)'
          : 'rgba(20, 184, 166, 0.45)';
        ctx.fill();

        const next = particles[(idx + 1) % particles.length];
        const dist = Math.hypot(p.x - next.x, p.y - next.y);
        if (dist < 220) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      if (isPlaying) {
        stateRef.current.tick += 1;
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [isPlaying, variant]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-brand-navyDark/45 pointer-events-none" />
      <div className="relative z-10">{children}</div>
      {showToggle && (
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause background motion' : 'Play background motion'}
          className="absolute bottom-5 right-5 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 text-white flex items-center justify-center transition touch-manipulation"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
      )}
    </div>
  );
}
