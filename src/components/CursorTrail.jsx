import React, { useEffect, useRef } from 'react';

// Cursor trail, modelled on the reference video Harsh sent (nithish.is-a.dev):
// one hair-thin line that GLIDES after the cursor with spring lag, bends into
// smooth swooshes as you change direction, stretches when you move fast and
// shrinks away when you stop. A chain of points chases the cursor (each point
// eases toward the one ahead of it), and the chain is drawn as one smooth
// tapered stroke. mix-blend-mode: difference keeps it visible on light,
// grey and dark sections. Off on touch devices / reduced motion.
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

    const N = 26; // chain length (longer tail, per Harsh's feedback)
    const pts = [];
    let mouseX = -100;
    let mouseY = -100;
    let hasMouse = false;
    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMouse) {
        hasMouse = true;
        for (let i = 0; i < N; i++) pts.push({ x: mouseX, y: mouseY });
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (hasMouse && pts.length === N) {
        // Head chases the real cursor; every next point eases toward the
        // point ahead of it. That lag is what makes the line glide and bend.
        pts[0].x += (mouseX - pts[0].x) * 0.5;
        pts[0].y += (mouseY - pts[0].y) * 0.5;
        for (let i = 1; i < N; i++) {
          pts[i].x += (pts[i - 1].x - pts[i].x) * 0.38;
          pts[i].y += (pts[i - 1].y - pts[i].y) * 0.38;
        }
        // Draw tail-to-head in short smooth pieces, tapering to a hairline.
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = N - 2; i >= 0; i--) {
          const t = 1 - i / (N - 1); // 0 at tail, 1 at head
          const p0 = pts[i];
          const p1 = pts[i + 1];
          const mx = (p0.x + p1.x) / 2;
          const my = (p0.y + p1.y) / 2;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(255,255,255,' + (0.14 + t * 0.62).toFixed(3) + ')';
          ctx.lineWidth = 0.3 + t * 2.1;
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
