import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

/**
 * InteractiveBackground — Global Mouse-Reactive Pastel / Cosmic Fluid Canvas
 *
 * Mounted once at the root layout (behind all routes via z-index: 0, pointer-events: none).
 * Combines:
 * - Soft ambient aurora clouds with subtle cursor parallax
 * - Smooth lagging cursor light aura (velocity & direction tinted)
 * - Soft fluid energy wakes gliding behind cursor movement
 * - Spring-physics particle field with delicate constellation connections
 * - Delicate upward-drifting sparkle trail
 * - Decorative expanding click ripples (never intercepts clicks)
 */

const PALETTES = {
  light: {
    auroras: [
      { r: 167, g: 139, b: 250, a: 0.24 }, // Lavender #A78BFA
      { r: 99, g: 102, b: 241, a: 0.16 },  // Electric Indigo #6366F1
      { r: 56, g: 189, b: 248, a: 0.19 },  // Sky Blue #38BDF8
      { r: 240, g: 171, b: 252, a: 0.20 }, // Soft Pink #F0ABFC
    ],
    auraCore: 'rgba(255, 255, 255, 0.72)',
    auraMid: [167, 139, 250],
    auraOuter: [56, 189, 248],
    particles: [
      [167, 139, 250],
      [99, 102, 241],
      [56, 189, 248],
      [240, 171, 252],
      [255, 255, 255],
    ],
    lineColor: [109, 90, 230],
    lineAlpha: 0.13,
    lineAlphaActive: 0.28,
    rippleRgb: [124, 92, 246],
    rippleGlow: [56, 189, 248],
    particleAlphaBoost: 0.55,
    wakeAlpha: 0.16,
  },
  dark: {
    auroras: [
      { r: 105, g: 85, b: 232, a: 0.26 },  // Electric Purple
      { r: 76, g: 29, b: 149, a: 0.28 },   // Deep Violet
      { r: 103, g: 232, b: 249, a: 0.16 }, // Glowing Cyan
      { r: 217, g: 70, b: 239, a: 0.16 },  // Soft Magenta
    ],
    auraCore: 'rgba(196, 181, 253, 0.22)',
    auraMid: [139, 92, 246],
    auraOuter: [103, 232, 249],
    particles: [
      [196, 181, 253],
      [139, 92, 246],
      [103, 232, 249],
      [245, 208, 254],
      [255, 255, 255],
    ],
    lineColor: [167, 139, 250],
    lineAlpha: 0.14,
    lineAlphaActive: 0.34,
    rippleRgb: [103, 232, 249],
    rippleGlow: [139, 92, 246],
    particleAlphaBoost: 0.78,
    wakeAlpha: 0.22,
  },
};

export const InteractiveBackground = () => {
  const { resolvedTheme } = useTheme();
  const canvasRef = useRef(null);
  const themeRef = useRef(resolvedTheme === 'dark' ? 'dark' : 'light');

  // Keep latest theme accessible inside rAF without restarting canvas
  useEffect(() => {
    themeRef.current = resolvedTheme === 'dark' ? 'dark' : 'light';
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let isHidden = document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;

    // Rolling frame time tracker for adaptive quality
    let avgFrameMs = 16.6;
    let lowPerfMode = false;

    // Cursor physics refs
    const pointer = {
      x: width * 0.5,
      y: height * 0.45,
      targetX: width * 0.5,
      targetY: height * 0.45,
      lastSpawnX: width * 0.5,
      lastSpawnY: height * 0.45,
      vx: 0,
      vy: 0,
      speed: 0,
      active: false,
      lastMoveTime: 0,
    };

    // Pooled dynamic collections (no unbounded growth)
    const particles = [];
    const sparkles = [];
    const ripples = [];
    const wakes = [];

    const MAX_SPARKLES = isCoarsePointer ? 0 : 72;
    const MAX_RIPPLES = 8;
    const MAX_WAKES = 18;

    const auroraNodes = [
      { bx: 0.22, by: 0.2, rx: 0.14, ry: 0.1, sx: 0.16, sy: 0.11, phase: 0.0, size: 0.56 },
      { bx: 0.78, by: 0.26, rx: 0.12, ry: 0.14, sx: 0.12, sy: 0.15, phase: 1.7, size: 0.52 },
      { bx: 0.52, by: 0.78, rx: 0.18, ry: 0.11, sx: 0.1, sy: 0.13, phase: 3.1, size: 0.58 },
      { bx: 0.18, by: 0.82, rx: 0.15, ry: 0.12, sx: 0.14, sy: 0.09, phase: 4.6, size: 0.48 },
    ];

    const createParticles = () => {
      particles.length = 0;
      const area = width * height;
      const baseCount = isCoarsePointer
        ? Math.min(42, Math.max(24, Math.round(area / 22000)))
        : Math.min(115, Math.max(54, Math.round(area / 15500)));

      for (let i = 0; i < baseCount; i++) {
        const homeX = Math.random() * width;
        const homeY = Math.random() * height;
        particles.push({
          x: homeX,
          y: homeY,
          homeX,
          homeY,
          vx: 0,
          vy: 0,
          radius: 1.1 + Math.random() * 1.9,
          colorIdx: i % 5,
          phaseX: Math.random() * Math.PI * 2,
          phaseY: Math.random() * Math.PI * 2,
          driftX: 10 + Math.random() * 20,
          driftY: 8 + Math.random() * 18,
          driftSpeed: 0.2 + Math.random() * 0.35,
          baseAlpha: 0.28 + Math.random() * 0.36,
          glow: 0,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const spawnSparkle = (x, y, speedFactor) => {
      if (sparkles.length >= MAX_SPARKLES) sparkles.shift();
      const angle = Math.random() * Math.PI * 2;
      const drift = 12 + Math.random() * 26 * speedFactor;
      sparkles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: Math.cos(angle) * drift * 0.4,
        vy: -14 - Math.random() * 24,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.55,
        size: 1.6 + Math.random() * 2.6,
        colorIdx: Math.floor(Math.random() * 5),
        star: Math.random() > 0.55,
      });
    };

    const spawnWake = (x, y, radiusBoost) => {
      if (wakes.length >= MAX_WAKES) wakes.shift();
      wakes.push({
        x,
        y,
        life: 0,
        maxLife: 0.95,
        radius: 36 + radiusBoost,
        maxRadius: 155 + radiusBoost * 1.4,
        hueShift: (pointer.vx * 0.02 + elapsed * 0.2) % 1,
      });
    };

    const drawFourPointStar = (cx, cy, outerR) => {
      const innerR = outerR * 0.32;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const drawStaticReducedFrame = () => {
      const pal = PALETTES[themeRef.current];
      ctx.clearRect(0, 0, width, height);
      const maxDim = Math.max(width, height);
      for (let i = 0; i < auroraNodes.length; i++) {
        const n = auroraNodes[i];
        const c = pal.auroras[i % pal.auroras.length];
        const x = n.bx * width;
        const y = n.by * height;
        const rad = n.size * maxDim;
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a * 0.9})`);
        g.addColorStop(1, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const renderFrame = (now) => {
      if (isHidden) {
        rafId = null;
        return;
      }

      const rawDt = now - lastTime;
      lastTime = now;
      const dt = Math.min(rawDt / 1000, 0.05);
      elapsed += dt;

      // Rolling frame-time monitor for adaptive quality
      avgFrameMs = avgFrameMs * 0.92 + rawDt * 0.08;
      lowPerfMode = avgFrameMs > 28;

      const pal = PALETTES[themeRef.current];
      const maxDim = Math.max(width, height);
      const idleSeconds = (now - pointer.lastMoveTime) / 1000;
      const pointerFresh = pointer.active && idleSeconds < 2.8 && !isCoarsePointer;

      // Smooth cursor interpolation
      const lerpFactor = 1 - Math.exp(-dt * 8.5);
      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * lerpFactor;
      pointer.y += (pointer.targetY - pointer.y) * lerpFactor;
      pointer.vx = (pointer.x - prevX) / Math.max(dt, 0.008);
      pointer.vy = (pointer.y - prevY) / Math.max(dt, 0.008);
      pointer.speed = Math.min(1800, Math.hypot(pointer.vx, pointer.vy));

      ctx.clearRect(0, 0, width, height);

      // 1. Slow Ambient Aurora Clouds with Gentle Parallax
      const pxNorm = pointer.active ? pointer.x / Math.max(width, 1) - 0.5 : 0;
      const pyNorm = pointer.active ? pointer.y / Math.max(height, 1) - 0.5 : 0;

      for (let i = 0; i < auroraNodes.length; i++) {
        const n = auroraNodes[i];
        const c = pal.auroras[i % pal.auroras.length];
        const parallax = (i % 2 === 0 ? 1 : -1) * 28;
        const cx =
          (n.bx + Math.sin(elapsed * n.sx + n.phase) * n.rx) * width + pxNorm * parallax;
        const cy =
          (n.by + Math.cos(elapsed * n.sy + n.phase) * n.ry) * height + pyNorm * parallax;
        const rad = n.size * maxDim;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})`);
        grad.addColorStop(0.55, `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a * 0.36})`);
        grad.addColorStop(1, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Fluid Energy Wake Waves behind Moving Cursor
      if (!lowPerfMode) {
        for (let i = wakes.length - 1; i >= 0; i--) {
          const w = wakes[i];
          w.life += dt;
          if (w.life >= w.maxLife) {
            wakes.splice(i, 1);
            continue;
          }
          const t = w.life / w.maxLife;
          const easeOut = 1 - Math.pow(1 - t, 3);
          const r = w.radius + (w.maxRadius - w.radius) * easeOut;
          const alpha = (1 - t) * (1 - t) * pal.wakeAlpha;
          const c = w.hueShift > 0.5 ? pal.auraOuter : pal.auraMid;

          const wakeGrad = ctx.createRadialGradient(w.x, w.y, r * 0.12, w.x, w.y, r);
          wakeGrad.addColorStop(0, `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha * 0.55})`);
          wakeGrad.addColorStop(0.6, `rgba(${pal.auraOuter[0]}, ${pal.auraOuter[1]}, ${pal.auraOuter[2]}, ${alpha * 0.25})`);
          wakeGrad.addColorStop(1, `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0)`);
          ctx.fillStyle = wakeGrad;
          ctx.beginPath();
          ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Soft Feathered Cursor Light Aura
      if (!isCoarsePointer && pointer.active) {
        const speedNorm = Math.min(1, pointer.speed / 950);
        const auraRadius = 240 + speedNorm * 95;
        const intensity = (pointerFresh ? 1 : Math.max(0.28, 1 - (idleSeconds - 2.8) * 0.2)) * (0.85 + speedNorm * 0.35);

        // Gently shift hue with velocity
        const mix = (Math.sin(elapsed * 0.6) * 0.5 + 0.5) * 0.5 + speedNorm * 0.45;
        const r = Math.round(pal.auraMid[0] + (pal.auraOuter[0] - pal.auraMid[0]) * mix);
        const g = Math.round(pal.auraMid[1] + (pal.auraOuter[1] - pal.auraMid[1]) * mix);
        const b = Math.round(pal.auraMid[2] + (pal.auraOuter[2] - pal.auraMid[2]) * mix);

        const auraGrad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          auraRadius
        );
        auraGrad.addColorStop(0, pal.auraCore);
        auraGrad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, ${0.22 * intensity})`);
        auraGrad.addColorStop(0.65, `rgba(${pal.auraOuter[0]}, ${pal.auraOuter[1]}, ${pal.auraOuter[2]}, ${0.09 * intensity})`);
        auraGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = auraGrad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Expanding Decorative Click Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += dt;
        if (rp.life >= rp.maxLife) {
          ripples.splice(i, 1);
          continue;
        }
        const t = rp.life / rp.maxLife;
        const eased = 1 - Math.pow(1 - t, 3);
        const r = 16 + rp.maxRadius * eased;
        const alpha = (1 - t) * (1 - t) * (themeRef.current === 'dark' ? 0.5 : 0.42);

        // Soft glowing band
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${pal.rippleRgb[0]}, ${pal.rippleRgb[1]}, ${pal.rippleRgb[2]}, ${alpha})`;
        ctx.lineWidth = 2.2 * (1 - t * 0.65);
        ctx.stroke();

        // Inner soft shimmer ring
        if (r > 28) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, r * 0.82, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${pal.rippleGlow[0]}, ${pal.rippleGlow[1]}, ${pal.rippleGlow[2]}, ${alpha * 0.45})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // 5. Spring-Physics Particle Field
      const interactR = 175;
      const interactRSq = interactR * interactR;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const targetX = p.homeX + Math.sin(elapsed * p.driftSpeed + p.phaseX) * p.driftX;
        const targetY = p.homeY + Math.cos(elapsed * p.driftSpeed * 0.88 + p.phaseY) * p.driftY;

        // Spring pull back toward home orbit
        p.vx += (targetX - p.x) * 4.2 * dt;
        p.vy += (targetY - p.y) * 4.2 * dt;

        // Cursor gentle repel + swirl
        let targetGlow = 0;
        if (!isCoarsePointer && pointer.active && idleSeconds < 4.5) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < interactRSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / interactR) * 340 * dt;
            const nx = dx / dist;
            const ny = dy / dist;
            // Subtle swirl blended with outward fluid push
            p.vx += (nx * 0.82 - ny * 0.28) * force;
            p.vy += (ny * 0.82 + nx * 0.28) * force;
            targetGlow = 1 - dist / interactR;
          }
        }

        // Click ripple outward push
        for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
          const rp = ripples[rIdx];
          const t = rp.life / rp.maxLife;
          const rpRadius = 16 + rp.maxRadius * (1 - Math.pow(1 - t, 3));
          const dx = p.x - rp.x;
          const dy = p.y - rp.y;
          const dist = Math.hypot(dx, dy);
          const bandDist = Math.abs(dist - rpRadius);
          if (bandDist < 42 && dist > 1) {
            const push = (1 - bandDist / 42) * (1 - t) * 420 * dt;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
            targetGlow = Math.max(targetGlow, (1 - t) * 0.9);
          }
        }

        // Smooth damping
        const damp = Math.exp(-dt * 4.5);
        p.vx *= damp;
        p.vy *= damp;
        p.x += p.vx;
        p.y += p.vy;
        p.glow += (targetGlow - p.glow) * Math.min(1, dt * 8);
      }

      // 6. Delicate Constellation Lines between Nearby Particles
      if (!lowPerfMode) {
        const maxLinkDist = isCoarsePointer ? 85 : 118;
        const maxLinkSq = maxLinkDist * maxLinkDist;
        ctx.lineWidth = 0.75;

        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxLinkSq) {
              const distRatio = 1 - Math.sqrt(distSq) / maxLinkDist;
              const energy = Math.max(a.glow, b.glow);
              const alpha =
                distRatio *
                (pal.lineAlpha + (pal.lineAlphaActive - pal.lineAlpha) * energy);
              ctx.strokeStyle = `rgba(${pal.lineColor[0]}, ${pal.lineColor[1]}, ${pal.lineColor[2]}, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Render Particles (no expensive shadowBlur)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const c = pal.particles[p.colorIdx];
        const alpha = Math.min(1, p.baseAlpha + p.glow * pal.particleAlphaBoost);
        const radius = p.radius + p.glow * 1.45;

        // Soft outer halo only when illuminated near cursor
        if (p.glow > 0.14) {
          ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${p.glow * 0.24})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Delicate Sparkle Trail
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= Math.exp(-dt * 2.2);
        const t = s.life / s.maxLife;
        const alpha = Math.sin(t * Math.PI) * (themeRef.current === 'dark' ? 0.92 : 0.78);
        const size = s.size * (1 - t * 0.35);
        const c = pal.particles[s.colorIdx];

        ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
        if (s.star) {
          drawFourPointStar(s.x, s.y, size * 1.65);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawStaticReducedFrame();
        return;
      }
      if (!rafId && !isHidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e) => {
      if (isCoarsePointer || prefersReducedMotion) return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
      pointer.lastMoveTime = performance.now();

      const dist = Math.hypot(e.clientX - pointer.lastSpawnX, e.clientY - pointer.lastSpawnY);
      if (dist > 18 && !lowPerfMode) {
        const speedFactor = Math.min(1.6, dist / 28);
        spawnSparkle(e.clientX, e.clientY, speedFactor);
        if (dist > 34) {
          spawnWake(e.clientX, e.clientY, Math.min(45, dist * 0.45));
        }
        pointer.lastSpawnX = e.clientX;
        pointer.lastSpawnY = e.clientY;
      }
    };

    const handlePointerDown = (e) => {
      if (isCoarsePointer || prefersReducedMotion) return;
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        life: 0,
        maxLife: 1.05,
        maxRadius: 210,
      });
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!isHidden) {
        startLoop();
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!isCoarsePointer && !prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen z-0 pointer-events-none overflow-hidden select-none"
    />
  );
};
