'use client';

import React, { useEffect, useRef } from 'react';

const SEED = 202607;
const PREWARM_STEPS = 75;
const FIXED_DT = 1 / 60;
const MAX_HISTORY = 26;
const VORTEX_RADIUS = 140;

// Deterministic Mulberry32 PRNG
function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 2D smooth gradient noise (Perlin-style with quintic fade 6t^5 - 15t^4 + 10t^3)
interface GradientNoise2D {
  sample: (x: number, y: number) => number;
}

function createGradientNoise2D(seed: number): GradientNoise2D {
  const rand = createMulberry32(seed);
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);

  for (let i = 0; i < 256; i++) {
    p[i] = i;
  }
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
  }

  // 16 isotropic unit gradient vectors to eliminate axial bias
  const gradX = new Float32Array(16);
  const gradY = new Float32Array(16);
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    gradX[i] = Math.cos(angle);
    gradY[i] = Math.sin(angle);
  }

  const fade = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);

  const sample = (x: number, y: number): number => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;

    const X = xi & 255;
    const Y = yi & 255;

    const u = fade(xf);
    const v = fade(yf);

    const aa = perm[perm[X] + Y] & 15;
    const ab = perm[perm[X] + Y + 1] & 15;
    const ba = perm[perm[X + 1] + Y] & 15;
    const bb = perm[perm[X + 1] + Y + 1] & 15;

    const gAA = gradX[aa] * xf + gradY[aa] * yf;
    const gBA = gradX[ba] * (xf - 1) + gradY[ba] * yf;
    const gAB = gradX[ab] * xf + gradY[ab] * (yf - 1);
    const gBB = gradX[bb] * (xf - 1) + gradY[bb] * (yf - 1);

    const x1 = gAA + u * (gBA - gAA);
    const x2 = gAB + u * (gBB - gAB);

    return x1 + v * (x2 - x1);
  };

  return { sample };
}

interface Ribbon {
  xs: Float32Array;
  ys: Float32Array;
  capacity: number;
  head: number;
  count: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speedScale: number;
  halfWidth: number;
  baseAlpha: number;
  r: number;
  g: number;
  b: number;
  age: number;
  maxAge: number;
  layer: number;
}

interface EdgeGradients {
  top: CanvasGradient;
  bottom: CanvasGradient;
  left: CanvasGradient;
  right: CanvasGradient;
  topH: number;
  bottomH: number;
  sideW: number;
}

interface PaletteChoice {
  r: number;
  g: number;
  b: number;
  alpha: number;
  halfWidth: number;
  layer: number;
}

// SYFA disciplined palette distribution:
// 55% graphite/slate, 18% Cobalt #2451FF, 12% Mint #00B274,
// 8% Marigold #E59D00, 4% Iris #6842FF, 3% Coral #DC3545
function pickRibbonPalette(rand: () => number): PaletteChoice {
  const p = rand();
  if (p < 0.55) {
    const deep = rand() > 0.62;
    return {
      r: 17,
      g: 19,
      b: 24,
      alpha: deep ? 0.25 + rand() * 0.17 : 0.14 + rand() * 0.14,
      halfWidth: deep ? 0.85 + rand() * 1.05 : 0.45 + rand() * 0.65,
      layer: deep ? 1 : 0,
    };
  }
  if (p < 0.73) {
    // Cobalt #2451FF
    return {
      r: 36,
      g: 81,
      b: 255,
      alpha: 0.28 + rand() * 0.26,
      halfWidth: 0.75 + rand() * 1.25,
      layer: 2,
    };
  }
  if (p < 0.85) {
    // Mint #00B274
    return {
      r: 0,
      g: 178,
      b: 116,
      alpha: 0.28 + rand() * 0.26,
      halfWidth: 0.75 + rand() * 1.2,
      layer: 2,
    };
  }
  if (p < 0.93) {
    // Marigold #E59D00
    return {
      r: 229,
      g: 157,
      b: 0,
      alpha: 0.30 + rand() * 0.26,
      halfWidth: 0.8 + rand() * 1.2,
      layer: 2,
    };
  }
  if (p < 0.97) {
    // Iris #6842FF
    return {
      r: 104,
      g: 66,
      b: 255,
      alpha: 0.30 + rand() * 0.26,
      halfWidth: 0.8 + rand() * 1.25,
      layer: 3,
    };
  }
  // Coral #DC3545
  return {
    r: 220,
    g: 53,
    b: 69,
    alpha: 0.32 + rand() * 0.26,
    halfWidth: 0.85 + rand() * 1.25,
    layer: 3,
  };
}

export interface HarmonicFlowFieldCanvasProps {
  className?: string;
}

export function HarmonicFlowFieldCanvas({
  className = '',
}: HarmonicFlowFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const noise = createGradientNoise2D(SEED);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let ribbons: Ribbon[] = [];
    let simTime = 0;
    let edgeGradients: EdgeGradients | null = null;

    // Pre-allocated scratch buffers for zero-GC calligraphic polygon rendering
    const leftX = new Float32Array(MAX_HISTORY);
    const leftY = new Float32Array(MAX_HISTORY);
    const rightX = new Float32Array(MAX_HISTORY);
    const rightY = new Float32Array(MAX_HISTORY);

    // Natural dipole pointer vortex state with smooth inertia
    let pointerActive = false;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pointerVx = 0;
    let pointerVy = 0;
    let pointerStrength = 0;
    let pointerSpinSign = 1;

    // Visibility & rAF lifecycle flags
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let rafId: number | null = null;
    let lastTimestamp = 0;

    // Stream-function potential psi(x, y, t) for divergence-free curl field
    const potential = (nx: number, ny: number, t: number): number => {
      const p1 = noise.sample(nx + t * 0.045, ny - t * 0.022);
      const p2 = noise.sample(nx * 2.08 - t * 0.032 + 19.3, ny * 2.08 + t * 0.028 - 7.1);
      return p1 + 0.34 * p2;
    };

    const sampleCurlVelocity = (
      x: number,
      y: number,
      t: number,
      out: { vx: number; vy: number }
    ): void => {
      // Scale inversely with a smooth harmonic wavelength (~290px)
      const invScale = 1 / 290;
      const nx = x * invScale;
      const ny = y * invScale;
      const eps = 0.0025;

      const dPsiDy = (potential(nx, ny + eps, t) - potential(nx, ny - eps, t)) / (2 * eps);
      const dPsiDx = (potential(nx + eps, ny, t) - potential(nx - eps, ny, t)) / (2 * eps);

      // Divergence-free curl: (dPsi/dy, -dPsi/dx) blended with calm left-to-right drift
      let vx = dPsiDy * 46 + 44;
      let vy = -dPsiDx * 42;

      // Gentle vertical harmonic containment near top & bottom margins
      const margin = height * 0.14;
      if (y < margin) {
        const pull = (margin - y) / margin;
        vy += pull * pull * 38;
      } else if (y > height - margin) {
        const pull = (y - (height - margin)) / margin;
        vy -= pull * pull * 38;
      }

      // Natural dipole pointer vortex: tangential swirl + gentle parting force
      if (pointerStrength > 0.004) {
        const dx = x - pointerX;
        const dy = y - pointerY;
        const distSq = dx * dx + dy * dy;
        const maxRSq = VORTEX_RADIUS * VORTEX_RADIUS;

        if (distSq < maxRSq && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const norm = 1 - dist / VORTEX_RADIUS;
          const falloff = norm * norm * pointerStrength;

          const invDist = 1 / dist;
          const rx = dx * invDist;
          const ry = dy * invDist;

          // Tangential swirl around the stone + gentle radial parting
          const tx = -ry * pointerSpinSign;
          const ty = rx * pointerSpinSign;

          const swirlMag = 128 * falloff;
          const partMag = 68 * falloff;

          // Subtle wake carryover from pointer velocity
          const wakeVx = Math.max(-90, Math.min(90, pointerVx * 0.18)) * falloff;
          const wakeVy = Math.max(-90, Math.min(90, pointerVy * 0.18)) * falloff;

          vx += tx * swirlMag + rx * partMag + wakeVx;
          vy += ty * swirlMag + ry * partMag + wakeVy;
        }
      }

      out.vx = vx;
      out.vy = vy;
    };

    const resetRibbonAt = (
      ribbon: Ribbon,
      x: number,
      y: number,
      age: number
    ): void => {
      ribbon.x = x;
      ribbon.y = y;
      ribbon.vx = 40;
      ribbon.vy = 0;
      ribbon.head = 0;
      ribbon.count = 1;
      ribbon.xs[0] = x;
      ribbon.ys[0] = y;
      ribbon.age = age;
    };

    const buildEdgeGradients = (): EdgeGradients => {
      const topH = Math.max(26, Math.round(height * 0.16));
      const bottomH = Math.max(26, Math.round(height * 0.16));
      const sideW = Math.min(72, Math.max(24, Math.round(width * 0.075)));

      const top = ctx.createLinearGradient(0, 0, 0, topH);
      top.addColorStop(0, 'rgba(255, 255, 255, 1)');
      top.addColorStop(0.55, 'rgba(255, 255, 255, 0.45)');
      top.addColorStop(1, 'rgba(255, 255, 255, 0)');

      const bottom = ctx.createLinearGradient(0, height - bottomH, 0, height);
      bottom.addColorStop(0, 'rgba(255, 255, 255, 0)');
      bottom.addColorStop(0.45, 'rgba(255, 255, 255, 0.45)');
      bottom.addColorStop(1, 'rgba(255, 255, 255, 1)');

      const left = ctx.createLinearGradient(0, 0, sideW, 0);
      left.addColorStop(0, 'rgba(255, 255, 255, 1)');
      left.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
      left.addColorStop(1, 'rgba(255, 255, 255, 0)');

      const right = ctx.createLinearGradient(width - sideW, 0, width, 0);
      right.addColorStop(0, 'rgba(255, 255, 255, 0)');
      right.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
      right.addColorStop(1, 'rgba(255, 255, 255, 1)');

      return { top, bottom, left, right, topH, bottomH, sideW };
    };

    const velScratch = { vx: 0, vy: 0 };
    let respawnRand = createMulberry32(SEED ^ 0x9e3779b9);

    const stepSimulation = (dt: number): void => {
      simTime += dt;

      // Update pointer inertia and decay
      if (pointerActive) {
        const ease = 1 - Math.exp(-dt * 14);
        const prevX = pointerX;
        const prevY = pointerY;
        pointerX += (pointerTargetX - pointerX) * ease;
        pointerY += (pointerTargetY - pointerY) * ease;
        const invDt = dt > 0.0001 ? 1 / dt : 60;
        const instVx = (pointerX - prevX) * invDt;
        const instVy = (pointerY - prevY) * invDt;
        pointerVx = pointerVx * 0.82 + instVx * 0.18;
        pointerVy = pointerVy * 0.82 + instVy * 0.18;
        if (Math.abs(pointerVx) + Math.abs(pointerVy) > 12) {
          pointerSpinSign = pointerVy >= 0 ? 1 : -1;
        }
        pointerStrength = Math.min(1, pointerStrength + dt * 4.5);
      } else if (pointerStrength > 0) {
        pointerStrength *= Math.exp(-dt * 3.2);
        pointerVx *= Math.exp(-dt * 5.0);
        pointerVy *= Math.exp(-dt * 5.0);
        if (pointerStrength < 0.004) {
          pointerStrength = 0;
          pointerVx = 0;
          pointerVy = 0;
        }
      }

      const marginX = 36;
      const marginY = 36;

      for (let i = 0; i < ribbons.length; i++) {
        const r = ribbons[i];
        r.age += dt;

        sampleCurlVelocity(r.x, r.y, simTime, velScratch);

        const targetVx = velScratch.vx * r.speedScale;
        const targetVy = velScratch.vy * r.speedScale;

        // Smooth velocity damping for fluid calligraphic arcs
        const blend = 1 - Math.exp(-dt * 8.5);
        r.vx += (targetVx - r.vx) * blend;
        r.vy += (targetVy - r.vy) * blend;

        r.x += r.vx * dt;
        r.y += r.vy * dt;

        // Push into ring buffer
        r.head = (r.head + 1) % r.capacity;
        r.xs[r.head] = r.x;
        r.ys[r.head] = r.y;
        if (r.count < r.capacity) {
          r.count++;
        }

        // Respawn gracefully if out of bounds or end of lifecycle
        const outOfBounds =
          r.x > width + marginX ||
          r.x < -marginX * 2 ||
          r.y < -marginY ||
          r.y > height + marginY;

        if (outOfBounds || r.age >= r.maxAge) {
          const spawnFromLeft = r.x > width + marginX || respawnRand() < 0.58;
          const nx = spawnFromLeft
            ? -12 - respawnRand() * 24
            : respawnRand() * width * 0.92;
          const ny = height * (0.08 + respawnRand() * 0.84);
          resetRibbonAt(r, nx, ny, 0);
        }
      }
    };

    const renderFrame = (): void => {
      // Crisp pure #FFFFFF SYFA editorial background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < ribbons.length; i++) {
        const r = ribbons[i];
        const count = r.count;
        if (count < 3) continue;

        // Smooth fade-in and fade-out across ribbon lifecycle
        const lifeT = r.age / r.maxAge;
        let lifeAlpha = 1;
        if (lifeT < 0.14) {
          lifeAlpha = lifeT / 0.14;
        } else if (lifeT > 0.84) {
          lifeAlpha = Math.max(0, (1 - lifeT) / 0.16);
        }
        const alpha = r.baseAlpha * lifeAlpha;
        if (alpha < 0.01) continue;

        const cap = r.capacity;
        const startIdx = (r.head - count + 1 + cap) % cap;

        for (let j = 0; j < count; j++) {
          const idx = (startIdx + j) % cap;
          const px = r.xs[idx];
          const py = r.ys[idx];

          let tx: number;
          let ty: number;
          if (j === 0) {
            const nextIdx = (idx + 1) % cap;
            tx = r.xs[nextIdx] - px;
            ty = r.ys[nextIdx] - py;
          } else if (j === count - 1) {
            const prevIdx = (idx - 1 + cap) % cap;
            tx = px - r.xs[prevIdx];
            ty = py - r.ys[prevIdx];
          } else {
            const prevIdx = (idx - 1 + cap) % cap;
            const nextIdx = (idx + 1) % cap;
            tx = r.xs[nextIdx] - r.xs[prevIdx];
            ty = r.ys[nextIdx] - r.ys[prevIdx];
          }

          const len = Math.hypot(tx, ty) || 1;
          const nx = -ty / len;
          const ny = tx / len;

          // Calligraphic profile: thin tail -> fuller body -> delicate nib tip
          const u = j / (count - 1);
          const taper = Math.sin(Math.PI * u);
          const profile = Math.pow(taper, 0.78) * (0.42 + 0.58 * Math.sqrt(u));
          const hw = r.halfWidth * profile;

          leftX[j] = px + nx * hw;
          leftY[j] = py + ny * hw;
          rightX[j] = px - nx * hw;
          rightY[j] = py - ny * hw;
        }

        ctx.fillStyle = `rgba(${r.r},${r.g},${r.b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(leftX[0], leftY[0]);
        for (let j = 1; j < count; j++) {
          ctx.lineTo(leftX[j], leftY[j]);
        }
        for (let j = count - 1; j >= 0; j--) {
          ctx.lineTo(rightX[j], rightY[j]);
        }
        ctx.closePath();
        ctx.fill();
      }

      // Feather all four edges smoothly into pure #FFFFFF
      if (edgeGradients) {
        ctx.fillStyle = edgeGradients.top;
        ctx.fillRect(0, 0, width, edgeGradients.topH);

        ctx.fillStyle = edgeGradients.bottom;
        ctx.fillRect(0, height - edgeGradients.bottomH, width, edgeGradients.bottomH);

        ctx.fillStyle = edgeGradients.left;
        ctx.fillRect(0, 0, edgeGradients.sideW, height);

        ctx.fillStyle = edgeGradients.right;
        ctx.fillRect(width - edgeGradients.sideW, 0, edgeGradients.sideW, height);
      }
    };

    const initSystem = (): void => {
      const rand = createMulberry32(SEED);
      respawnRand = createMulberry32(SEED ^ 0x9e3779b9);
      const isMobile = width < 640;
      const ribbonCount = isMobile ? 90 : 164;

      // Stratified grid jitter for balanced coverage across the full editorial band
      const cols = isMobile ? 10 : 16;
      const rows = Math.ceil(ribbonCount / cols);

      const nextRibbons: Ribbon[] = [];
      for (let i = 0; i < ribbonCount; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);

        const cellW = width / cols;
        const cellH = (height * 0.86) / rows;
        const startX = (col + 0.15 + rand() * 0.7) * cellW - 24;
        const startY = height * 0.07 + (row + 0.15 + rand() * 0.7) * cellH;

        const capacity = 18 + Math.floor(rand() * 9); // 18..26 points
        const palette = pickRibbonPalette(rand);
        const maxAge = 6.5 + rand() * 7.5;
        const initialAge = rand() * maxAge * 0.7;

        const ribbon: Ribbon = {
          xs: new Float32Array(capacity),
          ys: new Float32Array(capacity),
          capacity,
          head: 0,
          count: 1,
          x: startX,
          y: startY,
          vx: 44,
          vy: 0,
          speedScale: 0.78 + rand() * 0.48,
          halfWidth: palette.halfWidth,
          baseAlpha: palette.alpha,
          r: palette.r,
          g: palette.g,
          b: palette.b,
          age: initialAge,
          maxAge,
          layer: palette.layer,
        };
        ribbon.xs[0] = startX;
        ribbon.ys[0] = startY;
        nextRibbons.push(ribbon);
      }

      // Layer light graphite washes underneath deeper ink and pigment accents
      nextRibbons.sort((a, b) => a.layer - b.layer);
      ribbons = nextRibbons;
      simTime = 0;

      // Pre-warm 75 integration steps so frame 0 (and reduced-motion) is immediately a full print
      for (let step = 0; step < PREWARM_STEPS; step++) {
        stepSimulation(FIXED_DT);
      }

      renderFrame();
    };

    const resize = (): void => {
      const rect = container.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (nextW === width && nextH === height && nextDpr === dpr) return;

      width = nextW;
      height = nextH;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      edgeGradients = buildEdgeGradients();
      initSystem();
    };

    const stopLoop = (): void => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (timestamp: number): void => {
      if (!isInViewport || !isTabVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const rawDt = lastTimestamp ? (timestamp - lastTimestamp) / 1000 : FIXED_DT;
      lastTimestamp = timestamp;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

      stepSimulation(dt);
      renderFrame();

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = (): void => {
      if (prefersReducedMotion || !isInViewport || !isTabVisible) return;
      if (rafId !== null) return;
      lastTimestamp = 0;
      rafId = requestAnimationFrame(tick);
    };

    // Passive pointer handlers using offsetX/offsetY (zero layout reflow)
    const onPointerMove = (e: PointerEvent): void => {
      if (prefersReducedMotion) return;
      pointerTargetX = e.offsetX;
      pointerTargetY = e.offsetY;
      if (!pointerActive) {
        pointerX = pointerTargetX;
        pointerY = pointerTargetY;
        pointerActive = true;
      }
    };

    const onPointerDown = (e: PointerEvent): void => {
      if (prefersReducedMotion) return;
      pointerTargetX = e.offsetX;
      pointerTargetY = e.offsetY;
      pointerX = pointerTargetX;
      pointerY = pointerTargetY;
      pointerActive = true;
    };

    const onPointerLeave = (): void => {
      pointerActive = false;
    };

    const onVisibilityChange = (): void => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent): void => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        pointerActive = false;
        pointerStrength = 0;
        initSystem();
      } else {
        startLoop();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = entry ? entry.isIntersecting : true;
        if (isInViewport) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    canvas.addEventListener('pointercancel', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    resize();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointercancel', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Emergent Currents — generative calligraphic flow field artwork"
      className={`relative w-full overflow-hidden bg-white select-none ${className}`.trim()}
      style={{
        height: 'clamp(240px, 34vw, 380px)',
        touchAction: 'pan-y',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
        style={{ touchAction: 'pan-y' }}
      />
    </div>
  );
}

export default HarmonicFlowFieldCanvas;
