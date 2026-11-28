import React, { useEffect, useRef } from 'react';

// Cursor trail: a thin ink-like line follows the cursor's trajectory,
// forming smooth curves as you move and fading away behind you
// (inspired by the trail on nithish.is-a-dev, sent by Harsh).
// Drawn on a fixed canvas with mix-blend-mode: difference, so the line
// stays visible on light, grey and dark sections alike.
// Disabled on touch devices and for reduced-motion users.
export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const TRAIL_LIFE = 900; // ms — each point fades out after this
    const points = []; // {x, y, t}
    let lastX = null;
    let lastY = null;

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (lastX !== null) {
        const dx = x - lastX;
        const dy = y - lastY;
        if (dx * dx + dy * dy < 4) return; // ignore tiny jitter (<2px)
      }
      lastX = x;
      lastY = y;
      points.push({ x, y, t: performance.now() });
      if (points.length > 220) points.splice(0, points.length - 220);
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let raf = 0;
    const draw = (now) => {
      // Drop expired points so the line disappears behind the cursor
      while (points.length && now - points[0].t > TRAIL_LIFE) points.shift();

      ctx.clearRect(0, 0, width, height);

      if (points.length > 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        // Draw segment by segment so older parts are thinner + more transparent
        for (let i = 1; i < points.length - 1; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const p2 = points[i + 1];
          const age = (now - p1.t) / TRAIL_LIFE; // 0 fresh → 1 expired
          const alpha = Math.max(0, 1 - age) * 0.9;
          if (alpha <= 0.01) continue;
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2;
          const sx = (p0.x + p1.x) / 2;
          const sy = (p0.y + p1.y) / 2;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(p1.x, p1.y, mx, my);
          ctx.strokeStyle = 'rgba(255,255,255,' + alpha.toFixed(3) + ')';
          ctx.lineWidth = 0.6 + (1 - age) * 1.7; // fresh ≈ 2.3px, fading to a hairline
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1500,
        pointerEvents: 'none',
        mixBlendMode: 'difference'
      }}
    />
  );
}
