import React, { useEffect, useRef } from 'react';

// Cursor trail, modelled on the reference video Harsh sent (nithish.is-a.dev):
// one smooth line that GLIDES after the cursor with spring lag, bends into
// swooshes as you change direction, stretches when you move fast and fades
// when you stop. A chain of points chases the cursor (each point eases
// toward the one ahead of it). The chain is then drawn as ONE filled
// ribbon: a Catmull-Rom spline through the points, offset to both sides
// with a width that tapers from tail to head, and filled in a single path.
// Because it is one filled shape (not many little line segments), it stays
// perfectly smooth even when you spin the cursor in circles — no joints or
// dashes anywhere. Slightly thicker than before, per Harsh's feedback.
// mix-blend-mode: difference keeps it visible on light, grey and dark
// sections. Off on touch devices / reduced motion.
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

    const N = 26; // chain length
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

    // Catmull-Rom spline sample: returns a dense list of points running
    // head -> tail, each with t (0 at tail, 1 at head).
    const SUB = 7; // subdivisions per chain span
    const sampleSpline = () => {
      const ext = [pts[0], ...pts, pts[N - 1]];
      const out = [];
      for (let s = 0; s < ext.length - 3; s++) {
        const p0 = ext[s];
        const p1 = ext[s + 1];
        const p2 = ext[s + 2];
        const p3 = ext[s + 3];
        for (let j = 0; j < SUB; j++) {
          const u = j / SUB;
          const u2 = u * u;
          const u3 = u2 * u;
          out.push({
            x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * u + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3),
            y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * u + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * u2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * u3)
          });
        }
      }
      out.push({ x: pts[N - 1].x, y: pts[N - 1].y });
      const total = out.length - 1;
      out.forEach((p, i) => { p.t = 1 - i / total; });
      return out;
    };

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (hasMouse && pts.length === N) {
        // Head chases the real cursor; every next point eases toward the
        // point ahead of it. That lag is what makes the ribbon glide/bend.
        pts[0].x += (mouseX - pts[0].x) * 0.5;
        pts[0].y += (mouseY - pts[0].y) * 0.5;
        for (let i = 1; i < N; i++) {
          pts[i].x += (pts[i - 1].x - pts[i].x) * 0.38;
          pts[i].y += (pts[i - 1].y - pts[i].y) * 0.38;
        }

        const samples = sampleSpline();

        // Fade out when the chain is bunched up (cursor standing still).
        let chainLen = 0;
        for (let i = 1; i < N; i++) {
          chainLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
        }
        const fade = Math.min(1, chainLen / 55);
        if (fade > 0.02) {
          // Build the ribbon outline: left edge head->tail, right edge back.
          const left = [];
          const right = [];
          for (let i = 0; i < samples.length; i++) {
            const p = samples[i];
            const pn = samples[Math.min(i + 1, samples.length - 1)];
            const pp = samples[Math.max(i - 1, 0)];
            let dx = pn.x - pp.x;
            let dy = pn.y - pp.y;
            const len = Math.hypot(dx, dy) || 1;
            dx /= len;
            dy /= len;
            // Half-width: hairline at the tail, ~2.3px at the head.
            const w = 0.25 + p.t * 2.05;
            left.push({ x: p.x - dy * w, y: p.y + dx * w });
            right.push({ x: p.x + dy * w, y: p.y - dx * w });
          }
          ctx.beginPath();
          ctx.moveTo(left[0].x, left[0].y);
          for (let i = 1; i < left.length; i++) ctx.lineTo(left[i].x, left[i].y);
          for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i].x, right[i].y);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255,255,255,' + (0.88 * fade).toFixed(3) + ')';
          ctx.fill();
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
