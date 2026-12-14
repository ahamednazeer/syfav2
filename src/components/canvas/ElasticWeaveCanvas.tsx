'use client';

import React, { useEffect, useRef } from 'react';

export interface ElasticWeaveCanvasProps {
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  restX: number;
  restY: number;
}

interface StrandConfig {
  id: string;
  color: string;
  width: number;
  alpha: number;
  hasShadow: boolean;
  mobile: boolean;
  springK: number;
  damping: number;
  leftYRatio: number;
  rightYRatio: number;
  catenarySag: number;
  amp1: number;
  freq1: number;
  phase1: number;
  amp2: number;
  freq2: number;
  phase2: number;
  breathPhase: number;
  breathAmp: number;
  swayWeight: number;
}

interface StrandState {
  config: StrandConfig;
  particles: Particle[];
  segLengths: number[];
}

const PARTICLE_COUNT = 56;
const EDGE_OVERSCAN = 32;
const CONSTRAINT_ITERATIONS = 6;
const CONSTRAINT_STIFFNESS = 0.86;
const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05;
const MOBILE_BREAKPOINT = 640;
const MAX_IMPULSE = 7.2;
const MAX_SCROLL_SWAY = 7.5;

const STRAND_CONFIGS: readonly StrandConfig[] = [
  {
    id: 'stone-a',
    color: '#D7D5CE',
    width: 1.1,
    alpha: 0.9,
    hasShadow: false,
    mobile: true,
    springK: 0.026,
    damping: 0.955,
    leftYRatio: 0.22,
    rightYRatio: 0.74,
    catenarySag: 12,
    amp1: 0.09,
    freq1: 0.85,
    phase1: 0.4,
    amp2: 0.028,
    freq2: 2.1,
    phase2: 1.1,
    breathPhase: 0.2,
    breathAmp: 2.2,
    swayWeight: 0.65,
  },
  {
    id: 'stone-b',
    color: '#D7D5CE',
    width: 1.0,
    alpha: 0.86,
    hasShadow: false,
    mobile: false,
    springK: 0.028,
    damping: 0.954,
    leftYRatio: 0.78,
    rightYRatio: 0.28,
    catenarySag: -10,
    amp1: 0.085,
    freq1: 1.15,
    phase1: 2.5,
    amp2: 0.026,
    freq2: 2.4,
    phase2: 0.5,
    breathPhase: 1.9,
    breathAmp: 2.1,
    swayWeight: 0.58,
  },
  {
    id: 'obsidian-fine',
    color: '#111318',
    width: 1.2,
    alpha: 0.72,
    hasShadow: false,
    mobile: false,
    springK: 0.032,
    damping: 0.955,
    leftYRatio: 0.32,
    rightYRatio: 0.62,
    catenarySag: 8,
    amp1: 0.11,
    freq1: 1.25,
    phase1: 0.95,
    amp2: 0.032,
    freq2: 2.5,
    phase2: 2.0,
    breathPhase: 1.1,
    breathAmp: 2.4,
    swayWeight: 0.78,
  },
  {
    id: 'iris-fine',
    color: '#6842FF',
    width: 1.6,
    alpha: 0.86,
    hasShadow: false,
    mobile: false,
    springK: 0.035,
    damping: 0.955,
    leftYRatio: 0.68,
    rightYRatio: 0.2,
    catenarySag: -12,
    amp1: 0.1,
    freq1: 1.5,
    phase1: 2.15,
    amp2: 0.03,
    freq2: 2.8,
    phase2: 0.7,
    breathPhase: 2.6,
    breathAmp: 2.5,
    swayWeight: 0.82,
  },
  {
    id: 'coral-fine',
    color: '#DC3545',
    width: 1.6,
    alpha: 0.88,
    hasShadow: false,
    mobile: false,
    springK: 0.038,
    damping: 0.954,
    leftYRatio: 0.26,
    rightYRatio: 0.8,
    catenarySag: 11,
    amp1: 0.095,
    freq1: 1.4,
    phase1: 4.1,
    amp2: 0.028,
    freq2: 2.6,
    phase2: 1.8,
    breathPhase: 3.8,
    breathAmp: 2.4,
    swayWeight: 0.86,
  },
  {
    id: 'marigold',
    color: '#E59D00',
    width: 2.2,
    alpha: 0.93,
    hasShadow: true,
    mobile: true,
    springK: 0.031,
    damping: 0.955,
    leftYRatio: 0.76,
    rightYRatio: 0.36,
    catenarySag: 14,
    amp1: 0.11,
    freq1: 0.9,
    phase1: 3.5,
    amp2: 0.032,
    freq2: 1.9,
    phase2: 0.6,
    breathPhase: 4.5,
    breathAmp: 2.6,
    swayWeight: 0.9,
  },
  {
    id: 'mint',
    color: '#00B274',
    width: 2.6,
    alpha: 0.94,
    hasShadow: true,
    mobile: true,
    springK: 0.029,
    damping: 0.956,
    leftYRatio: 0.38,
    rightYRatio: 0.82,
    catenarySag: -10,
    amp1: 0.115,
    freq1: 1.1,
    phase1: 4.7,
    amp2: 0.03,
    freq2: 2.2,
    phase2: 2.8,
    breathPhase: 5.2,
    breathAmp: 2.5,
    swayWeight: 0.95,
  },
  {
    id: 'obsidian-primary',
    color: '#111318',
    width: 3.2,
    alpha: 0.95,
    hasShadow: true,
    mobile: true,
    springK: 0.027,
    damping: 0.956,
    leftYRatio: 0.62,
    rightYRatio: 0.18,
    catenarySag: 15,
    amp1: 0.125,
    freq1: 0.95,
    phase1: 1.75,
    amp2: 0.032,
    freq2: 1.95,
    phase2: 3.9,
    breathPhase: 0.8,
    breathAmp: 2.3,
    swayWeight: 0.92,
  },
  {
    id: 'cobalt-hero',
    color: '#2451FF',
    width: 3.6,
    alpha: 0.98,
    hasShadow: true,
    mobile: true,
    springK: 0.03,
    damping: 0.955,
    leftYRatio: 0.18,
    rightYRatio: 0.56,
    catenarySag: -12,
    amp1: 0.125,
    freq1: 1.2,
    phase1: 0.15,
    amp2: 0.034,
    freq2: 2.25,
    phase2: 1.45,
    breathPhase: 2.1,
    breathAmp: 2.6,
    swayWeight: 1.0,
  },
];

function computeRestY(
  config: StrandConfig,
  u: number,
  height: number,
  isMobile: boolean
): number {
  const baseY =
    height * (config.leftYRatio + (config.rightYRatio - config.leftYRatio) * u);
  // Gentle edge taper so strands flow openly past the viewport edges without pinching
  const env = Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.55);
  const mobileScale = isMobile ? 0.82 : 1;
  const catenary = 4 * u * (1 - u) * config.catenarySag * mobileScale;
  const wave1 =
    Math.sin(u * Math.PI * 2 * config.freq1 + config.phase1) *
    (height * config.amp1 * mobileScale) *
    env;
  const wave2 =
    Math.sin(u * Math.PI * 2 * config.freq2 + config.phase2) *
    (height * config.amp2 * mobileScale) *
    env;
  return baseY + catenary + wave1 + wave2;
}

function buildStrands(width: number, height: number): StrandState[] {
  const isMobile = width < MOBILE_BREAKPOINT;
  const activeConfigs = isMobile
    ? STRAND_CONFIGS.filter((c) => c.mobile)
    : STRAND_CONFIGS;
  const totalSpan = width + EDGE_OVERSCAN * 2;

  return activeConfigs.map((config) => {
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u = i / (PARTICLE_COUNT - 1);
      const restX = -EDGE_OVERSCAN + u * totalSpan;
      const restY = computeRestY(config, u, height, isMobile);
      particles.push({
        x: restX,
        y: restY,
        oldX: restX,
        oldY: restY,
        restX,
        restY,
      });
    }

    const segLengths: number[] = [];
    for (let i = 0; i < PARTICLE_COUNT - 1; i++) {
      const dx = particles[i + 1].restX - particles[i].restX;
      const dy = particles[i + 1].restY - particles[i].restY;
      segLengths.push(Math.hypot(dx, dy));
    }

    return { config, particles, segLengths };
  });
}

// Smooth Catmull-Rom to cubic Bézier conversion for silky, kink-free tensioned curves
function traceCatmullRomPath(
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  offsetY: number
): void {
  const len = particles.length;
  if (len < 2) return;

  ctx.beginPath();
  ctx.moveTo(particles[0].x, particles[0].y + offsetY);

  for (let i = 0; i < len - 1; i++) {
    const p0 = particles[i === 0 ? 0 : i - 1];
    const p1 = particles[i];
    const p2 = particles[i + 1];
    const p3 = particles[i + 2 < len ? i + 2 : len - 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6 + offsetY;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6 + offsetY;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y + offsetY);
  }
}

export function ElasticWeaveCanvas({ className }: ElasticWeaveCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let strands: StrandState[] = [];
    let leftFadeGrad: CanvasGradient | null = null;
    let rightFadeGrad: CanvasGradient | null = null;

    let rafId: number | null = null;
    let lastTimestamp = 0;
    let accumulator = 0;
    let simTime = 0;

    let isInViewport = true;
    let isDocVisible = !document.hidden;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    // Pointer tracking state (zero-reflow via offsetX/offsetY)
    const pointer = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
    };

    // Passive scroll inertia state (bounded <= 7.5px)
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let scrollSwayY = 0;

    function rebuildEdgeMasks(): void {
      if (!ctx || width <= 0) return;
      const fadeWidth = Math.max(32, width * 0.07);

      const lg = ctx.createLinearGradient(0, 0, fadeWidth, 0);
      lg.addColorStop(0, 'rgba(0, 0, 0, 1)');
      lg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      leftFadeGrad = lg;

      const rg = ctx.createLinearGradient(width - fadeWidth, 0, width, 0);
      rg.addColorStop(0, 'rgba(0, 0, 0, 0)');
      rg.addColorStop(1, 'rgba(0, 0, 0, 1)');
      rightFadeGrad = rg;
    }

    function resize(nextWidth: number, nextHeight: number): void {
      const w = Math.max(1, Math.round(nextWidth));
      const h = Math.max(1, Math.round(nextHeight));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (w === width && h === height && nextDpr === dpr && strands.length > 0) {
        return;
      }

      width = w;
      height = h;
      dpr = nextDpr;

      if (!canvas || !ctx) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      strands = buildStrands(width, height);
      rebuildEdgeMasks();
      render();
    }

    function applyGaussianPluck(
      strandIndex: number,
      px: number,
      py: number,
      ivx: number,
      ivy: number,
      scale: number
    ): void {
      const strand = strands[strandIndex];
      if (!strand) return;

      const pts = strand.particles;
      const isMobile = width < MOBILE_BREAKPOINT;
      const sigmaX = isMobile ? 85 : 115;
      const sigmaY = isMobile ? 38 : 48;
      const twoSigmaXSq = 2 * sigmaX * sigmaX;
      const twoSigmaYSq = 2 * sigmaY * sigmaY;

      // Find vertical proximity to this strand at pointer X
      let nearestIdx = 1;
      let minAbsDx = Infinity;
      for (let i = 1; i < PARTICLE_COUNT - 1; i++) {
        const adx = Math.abs(pts[i].x - px);
        if (adx < minAbsDx) {
          minAbsDx = adx;
          nearestIdx = i;
        }
      }

      const nearestDy = pts[nearestIdx].y - py;
      if (Math.abs(nearestDy) > sigmaY * 2.6) return;

      const verticalWeight = Math.exp(-(nearestDy * nearestDy) / twoSigmaYSq);
      if (verticalWeight < 0.02) return;

      // Compute local strand normal at nearest point for clean perpendicular pluck
      const prev = pts[Math.max(0, nearestIdx - 1)];
      const next = pts[Math.min(PARTICLE_COUNT - 1, nearestIdx + 1)];
      const tx = next.x - prev.x;
      const ty = next.y - prev.y;
      const tLen = Math.hypot(tx, ty) || 1;
      const nx = -ty / tLen;
      const ny = tx / tLen;

      const normalVel = ivx * nx + ivy * ny;
      const rawImpulse = normalVel * verticalWeight * scale;
      const clampedPeak = Math.max(
        -MAX_IMPULSE,
        Math.min(MAX_IMPULSE, rawImpulse)
      );

      if (Math.abs(clampedPeak) < 0.08) return;

      // Distribute force smoothly along strand via wide Gaussian kernel (zero apex kink)
      const cutoffX = sigmaX * 3;
      for (let i = 1; i < PARTICLE_COUNT - 1; i++) {
        const p = pts[i];
        const dx = p.x - px;
        if (Math.abs(dx) > cutoffX) continue;

        const u = i / (PARTICLE_COUNT - 1);
        const edgeDamp = Math.sin(Math.PI * u);
        const gaussX = Math.exp(-(dx * dx) / twoSigmaXSq) * edgeDamp;
        const imp = clampedPeak * gaussX;

        p.x += nx * imp * 0.28 + ivx * verticalWeight * gaussX * scale * 0.05;
        p.y += ny * imp + ivy * verticalWeight * gaussX * scale * 0.08;
      }

      // Enriched sympathetic ripple propagation to adjacent strands (±1 at 30%, ±2 at 12%)
      if (Math.abs(clampedPeak) > 0.25) {
        const sympSigmaX = sigmaX * 1.25;
        const twoSympSigmaXSq = 2 * sympSigmaX * sympSigmaX;
        const sympCutoffX = sympSigmaX * 3;

        const neighbors: [number, number][] = [
          [strandIndex - 1, 0.3],
          [strandIndex + 1, 0.3],
          [strandIndex - 2, 0.12],
          [strandIndex + 2, 0.12],
        ];

        for (const [nIdx, weight] of neighbors) {
          const neighbor = strands[nIdx];
          if (!neighbor) continue;
          const nPts = neighbor.particles;
          for (let i = 1; i < PARTICLE_COUNT - 1; i++) {
            const np = nPts[i];
            const dx = np.x - px;
            if (Math.abs(dx) > sympCutoffX) continue;

            const u = i / (PARTICLE_COUNT - 1);
            const edgeDamp = Math.sin(Math.PI * u);
            const gauss = Math.exp(-(dx * dx) / twoSympSigmaXSq) * edgeDamp;
            np.y += clampedPeak * weight * gauss * 0.72;
          }
        }
      }
    }

    function stepPhysics(): void {
      simTime += FIXED_DT;

      // Decay passive scroll sway smoothly
      scrollSwayY += (scrollVelocity - scrollSwayY) * 0.14;
      scrollVelocity *= 0.86;
      if (Math.abs(scrollVelocity) < 0.005) scrollVelocity = 0;
      if (Math.abs(scrollSwayY) < 0.005) scrollSwayY = 0;

      const clampedSway = Math.max(
        -MAX_SCROLL_SWAY,
        Math.min(MAX_SCROLL_SWAY, scrollSwayY)
      );

      for (let s = 0; s < strands.length; s++) {
        const { config, particles, segLengths } = strands[s];

        // 1. Verlet integration + harmonic resting spring + idle breathing
        for (let i = 1; i < PARTICLE_COUNT - 1; i++) {
          const p = particles[i];
          const u = i / (PARTICLE_COUNT - 1);
          const env = Math.sin(Math.PI * u);

          const vx = (p.x - p.oldX) * config.damping;
          const vy = (p.y - p.oldY) * config.damping;

          p.oldX = p.x;
          p.oldY = p.y;

          const breath =
            Math.sin(simTime * 0.65 + config.breathPhase + u * Math.PI * 1.8) *
            config.breathAmp *
            env;
          const sway = clampedSway * config.swayWeight * env;

          const targetX = p.restX;
          const targetY = p.restY + breath + sway;

          p.x += vx + (targetX - p.x) * config.springK;
          p.y += vy + (targetY - p.y) * config.springK;
        }

        // 2. Jakobsen distance-constraint relaxation (6 iterations)
        for (let iter = 0; iter < CONSTRAINT_ITERATIONS; iter++) {
          const first = particles[0];
          first.x = first.restX;
          first.y = first.restY;
          const last = particles[PARTICLE_COUNT - 1];
          last.x = last.restX;
          last.y = last.restY;

          for (let i = 0; i < PARTICLE_COUNT - 1; i++) {
            const p1 = particles[i];
            const p2 = particles[i + 1];
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const dist = Math.hypot(dx, dy) || 0.0001;
            const restLen = segLengths[i];
            const diff = ((dist - restLen) / dist) * CONSTRAINT_STIFFNESS;

            const offsetX = dx * diff;
            const offsetY = dy * diff;

            if (i === 0) {
              p2.x -= offsetX;
              p2.y -= offsetY;
            } else if (i === PARTICLE_COUNT - 2) {
              p1.x += offsetX;
              p1.y += offsetY;
            } else {
              p1.x += offsetX * 0.5;
              p1.y += offsetY * 0.5;
              p2.x -= offsetX * 0.5;
              p2.y -= offsetY * 0.5;
            }
          }
        }
      }
    }

    function render(): void {
      if (!ctx || width <= 0 || height <= 0 || strands.length === 0) return;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Pass 1: Soft contact shadows beneath primary strands (zero blur cost)
      for (let s = 0; s < strands.length; s++) {
        const { config, particles } = strands[s];
        if (!config.hasShadow) continue;

        traceCatmullRomPath(ctx, particles, 7.5);
        ctx.strokeStyle = 'rgba(17, 19, 24, 0.06)';
        ctx.lineWidth = config.width * 1.35;
        ctx.stroke();

        traceCatmullRomPath(ctx, particles, 9.5);
        ctx.strokeStyle = 'rgba(17, 19, 24, 0.025)';
        ctx.lineWidth = config.width * 2.05;
        ctx.stroke();
      }

      // Pass 2: Sculptural elastic ribbons via smooth Catmull-Rom cubic Bézier splines
      for (let s = 0; s < strands.length; s++) {
        const { config, particles } = strands[s];
        traceCatmullRomPath(ctx, particles, 0);
        ctx.globalAlpha = config.alpha;
        ctx.strokeStyle = config.color;
        ctx.lineWidth = config.width;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Pass 3: Wide organic horizontal edge fade (7% far left/right)
      const fadeWidth = Math.max(32, width * 0.07);
      if (leftFadeGrad && rightFadeGrad) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = leftFadeGrad;
        ctx.fillRect(0, 0, fadeWidth, height);
        ctx.fillStyle = rightFadeGrad;
        ctx.fillRect(width - fadeWidth, 0, fadeWidth, height);
        ctx.restore();
      }
    }

    function tick(timestamp: number): void {
      rafId = null;
      if (prefersReducedMotion || !isInViewport || !isDocVisible) {
        return;
      }

      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }

      const rawDt = Math.min((timestamp - lastTimestamp) / 1000, MAX_FRAME_DT);
      lastTimestamp = timestamp;
      accumulator += rawDt;

      let steps = 0;
      while (accumulator >= FIXED_DT && steps < 2) {
        stepPhysics();
        accumulator -= FIXED_DT;
        steps++;
      }

      render();
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop(): void {
      if (prefersReducedMotion || !isInViewport || !isDocVisible) return;
      if (rafId !== null) return;
      lastTimestamp = 0;
      accumulator = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop(): void {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    // Pointer interaction handlers (passive, never blocks vertical page scroll)
    function onPointerMove(e: PointerEvent): void {
      if (prefersReducedMotion || !isInViewport) return;

      const x = e.offsetX;
      const y = e.offsetY;

      if (!pointer.active) {
        pointer.active = true;
        pointer.x = x;
        pointer.y = y;
        return;
      }

      const rawVx = x - pointer.x;
      const rawVy = y - pointer.y;
      pointer.x = x;
      pointer.y = y;

      pointer.vx = pointer.vx * 0.45 + rawVx * 0.55;
      pointer.vy = pointer.vy * 0.45 + rawVy * 0.55;

      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (speed < 0.35) return;

      for (let s = 0; s < strands.length; s++) {
        applyGaussianPluck(s, x, y, pointer.vx, pointer.vy, 0.34);
      }
    }

    function onPointerDown(e: PointerEvent): void {
      if (prefersReducedMotion || !isInViewport) return;

      const x = e.offsetX;
      const y = e.offsetY;
      pointer.active = true;
      pointer.x = x;
      pointer.y = y;

      for (let s = 0; s < strands.length; s++) {
        const dir = s % 2 === 0 ? 1 : -1;
        applyGaussianPluck(s, x, y, 0, dir * 11, 0.48);
      }
    }

    function onPointerLeave(): void {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    }

    // Passive scroll velocity impulse (zero DOM writes, zero rAF polling)
    function onScroll(): void {
      if (prefersReducedMotion || !isInViewport || !isDocVisible) {
        lastScrollY = window.scrollY;
        return;
      }
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;

      scrollVelocity = Math.max(
        -MAX_SCROLL_SWAY,
        Math.min(MAX_SCROLL_SWAY, scrollVelocity + deltaY * 0.14)
      );
    }

    function onVisibilityChange(): void {
      isDocVisible = !document.hidden;
      if (isDocVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    }

    function onMotionPreferenceChange(e: MediaQueryListEvent): void {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        strands = buildStrands(width, height);
        render();
      } else {
        startLoop();
      }
    }

    const initialRect = container.getBoundingClientRect();
    resize(initialRect.width, initialRect.height);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      resize(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInViewport = entry.isIntersecting;
        if (isInViewport) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionPreferenceChange);

    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionPreferenceChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive woven elastic strands gently undulating across the page"
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(240px, 34vw, 380px)',
        overflow: 'hidden',
        background: 'transparent',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          touchAction: 'pan-y',
        }}
      />
    </div>
  );
}

export default ElasticWeaveCanvas;
