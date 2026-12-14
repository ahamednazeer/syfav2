'use client';

import React, { useEffect, useRef } from 'react';

export interface SculpturalShaderCanvasProps {
  className?: string;
}

const VERTEX_SHADER_SOURCE = `#version 300 es
precision highp float;

void main() {
    // Fullscreen triangle covering clip space [-1, 1] with zero VBO overhead
    vec2 pos = vec2(
        float((gl_VertexID & 1) << 2) - 1.0,
        float((gl_VertexID & 2) << 1) - 1.0
    );
    gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_pointerStrength;

out vec4 fragColor;

const mat2 FBM_MTX = mat2(0.80, 0.60, -0.60, 0.80);

// Sin-free 2D hash with uniform precision across all quadrants
float hash21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

// C2-continuous quintic value noise so derivatives & iso-contours stay silk-smooth
float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    float a = hash21(i + vec2(0.0, 0.0));
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// 4-octave decorrelated FBM (sculptural fluidity within strict GPU budget)
float fbm(vec2 p) {
    float value = 0.0;
    value += 0.5000 * noise(p); p = FBM_MTX * p * 2.02;
    value += 0.2500 * noise(p); p = FBM_MTX * p * 2.03;
    value += 0.1250 * noise(p); p = FBM_MTX * p * 2.01;
    value += 0.0625 * noise(p);
    return value / 0.9375;
}

void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    // Aspect-corrected studio canvas space
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.05;

    // Gentle radial liquid-lens deformation around spring-smoothed pointer
    vec2 ptr = (u_pointer - 0.5) * vec2(aspect, 1.0) * 2.05;
    vec2 diff = p - ptr;
    float dist = length(diff);
    float lensFalloff = exp(-dist * dist * 4.2);
    float ripple = sin(dist * 10.5 - u_time * 1.35) * 0.022 * lensFalloff;
    vec2 radialDir = diff / max(dist, 0.0001);
    vec2 tangentDir = vec2(-radialDir.y, radialDir.x);

    p -= radialDir * (0.135 * lensFalloff + ripple) * u_pointerStrength;
    p += tangentDir * (0.042 * lensFalloff) * u_pointerStrength;

    // 2-stage FBM Domain Warping:
    // q = fbm(p), r = fbm(p + 1.8 * q + u_time * 0.04), h = fbm(p + 1.6 * r)
    float t = u_time * 0.04;
    vec2 q = vec2(
        fbm(p + vec2(0.0, 0.0)),
        fbm(p + vec2(5.2, 1.3))
    );

    vec2 r = vec2(
        fbm(p + 1.8 * q + vec2(1.7, 9.2) + vec2(t, -t * 0.72)),
        fbm(p + 1.8 * q + vec2(8.3, 2.8) + vec2(-t * 0.65, t * 0.88))
    );

    float h = fbm(p + 1.6 * r);

    // Sculptural micro-relief using hardware screen-space derivatives
    vec2 gradH = vec2(dFdx(h), dFdy(h));
    float slope = clamp(length(gradH) * 90.0, 0.0, 1.0);
    vec3 surfNormal = normalize(vec3(-gradH.x * 165.0, -gradH.y * 165.0, 1.0));
    vec3 lightDir = normalize(vec3(-0.45, 0.62, 0.64));
    float relief = dot(surfNormal, lightDir) * 0.5 + 0.5;

    // SYFA light-studio surface palette (#FFFFFF to warm alabaster #F5F4EE)
    vec3 pureWhite = vec3(1.0, 1.0, 1.0);
    vec3 warmAlabaster = vec3(0.9608, 0.9569, 0.9333);
    vec3 softStone = vec3(0.9333, 0.9373, 0.9490);

    float foldDepth = smoothstep(0.22, 0.82, h);
    vec3 surface = mix(warmAlabaster, pureWhite, foldDepth * 0.78 + relief * 0.22);
    surface = mix(surface, softStone, smoothstep(0.68, 1.12, length(q)) * 0.28);

    // Curvature peak masks driven by warp intermediates (length(q), r.x, r.y)
    float qMag = length(q);
    float cobaltRidge = smoothstep(0.66, 0.92, r.x * 0.68 + qMag * 0.38);
    float mintRidge = smoothstep(0.64, 0.90, r.y * 0.72 + (1.0 - r.x) * 0.32);
    float marigoldRidge = smoothstep(0.70, 0.94, length(r) * 0.58 + h * 0.44);

    // Subtle atmospheric pigment veil on elevated silk crests (keeps artwork bright & editorial)
    vec3 syfaCobalt = vec3(0.1412, 0.3176, 1.0);     // #2451FF
    vec3 syfaMint = vec3(0.0, 0.6980, 0.4549);       // #00B274
    vec3 syfaMarigold = vec3(0.8980, 0.6157, 0.0);   // #E59D00
    vec3 obsidian = vec3(0.0667, 0.0745, 0.0941);    // #111318

    surface = mix(surface, syfaCobalt, cobaltRidge * 0.032 + lensFalloff * u_pointerStrength * 0.025);
    surface = mix(surface, syfaMint, mintRidge * 0.028);
    surface = mix(surface, syfaMarigold, marigoldRidge * 0.026);

    // Anti-aliased topographic iso-contour lines via fwidth()
    float majorFreq = 13.5;
    float majorField = h * majorFreq;
    float majorDist = abs(fract(majorField - 0.5) - 0.5);
    float majorFw = max(fwidth(majorField), 0.0005);
    float majorLine = 1.0 - smoothstep(0.0, majorFw * 1.45, majorDist);
    // Prevent aliasing moire in ultra-compressed fold zones
    majorLine *= smoothstep(0.58, 0.18, majorFw);

    // Delicate intermediate sub-contours
    float minorField = h * (majorFreq * 2.0);
    float minorDist = abs(fract(minorField - 0.5) - 0.5);
    float minorFw = max(fwidth(minorField), 0.0005);
    float minorLine = (1.0 - smoothstep(0.0, minorFw * 1.15, minorDist)) * (1.0 - majorLine);
    minorLine *= smoothstep(0.52, 0.16, minorFw);

    // Accent ridge coloring on selective contour crests
    vec3 contourColor = obsidian;
    contourColor = mix(contourColor, syfaCobalt, cobaltRidge * 0.85);
    contourColor = mix(contourColor, syfaMint, mintRidge * 0.82 * (1.0 - cobaltRidge * 0.5));
    contourColor = mix(contourColor, syfaMarigold, marigoldRidge * 0.82 * (1.0 - cobaltRidge * 0.4));

    // Elevate cobalt subtly right under the tactile pointer lens
    contourColor = mix(contourColor, syfaCobalt, lensFalloff * u_pointerStrength * 0.55);

    // Fine graphite opacity (12%-28%) boosted slightly along accent ridges
    float accentBoost = max(cobaltRidge, max(mintRidge, marigoldRidge));
    float majorAlpha = mix(0.20, 0.34, accentBoost) * (0.85 + 0.15 * slope);
    float minorAlpha = mix(0.085, 0.145, accentBoost);

    vec3 col = mix(surface, contourColor, majorLine * majorAlpha);
    col = mix(col, contourColor, minorLine * minorAlpha);

    // Smooth 4-sided edge vignette dissolving seamlessly into pure #FFFFFF
    float edgeX = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x);
    float edgeY = smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.78, uv.y);
    float edgeMask = smoothstep(0.0, 1.0, edgeX * edgeY);

    col = mix(pureWhite, col, edgeMask);

    fragColor = vec4(col, 1.0);
}
`;

const STATIC_EQUILIBRIUM_TIME = 1.8;

/**
 * Unconditionally stable implicit critically damped spring step.
 */
function stepCriticallyDampedSpring(
  value: number,
  velocity: number,
  target: number,
  omega: number,
  dt: number
): [number, number] {
  const f = 1 + 2 * dt * omega;
  const oo = omega * omega;
  const hoo = dt * oo;
  const hhoo = dt * hoo;
  const detInv = 1 / (f + hhoo);
  const nextValue = (f * value + dt * velocity + hhoo * target) * detInv;
  const nextVelocity = (velocity + hoo * (target - value)) * detInv;
  return [nextValue, nextVelocity];
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source.trim());
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createShaderProgram(
  gl: WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string
): {
  program: WebGLProgram;
  vertexShader: WebGLShader;
  fragmentShader: WebGLShader;
} | null {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  if (!vertexShader) return null;

  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!fragmentShader) {
    gl.deleteShader(vertexShader);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  return { program, vertexShader, fragmentShader };
}

/**
 * Lightweight 2D Canvas topographic contour renderer used automatically
 * when WebGL2 context creation fails on software/restricted devices.
 */
function drawFallbackTopography(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
  pointerStrength: number
): void {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Subtle warm alabaster sculptural elevation wash
  const washGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    width * 0.04,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.58
  );
  washGrad.addColorStop(0, 'rgba(245, 244, 238, 0.92)');
  washGrad.addColorStop(0.65, 'rgba(245, 244, 238, 0.45)');
  washGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = washGrad;
  ctx.fillRect(0, 0, width, height);

  const lineCount = 26;
  const cols = 72;
  const slowT = time * 0.16;
  const px = pointerX * width;
  const py = (1 - pointerY) * height;

  for (let i = 0; i < lineCount; i++) {
    const v = (i + 1) / (lineCount + 1);
    const baseY = v * height;
    const isMajor = i % 2 === 0;

    // Selective accent ridges matching SYFA palette
    let strokeStyle = isMajor
      ? 'rgba(17, 19, 24, 0.21)'
      : 'rgba(17, 19, 24, 0.095)';
    if (i === 7 || i === 8) {
      strokeStyle = 'rgba(36, 81, 255, 0.30)'; // Cobalt
    } else if (i === 14 || i === 15) {
      strokeStyle = 'rgba(0, 178, 116, 0.26)'; // Mint
    } else if (i === 20) {
      strokeStyle = 'rgba(229, 157, 0, 0.26)'; // Marigold
    }

    ctx.beginPath();
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = isMajor ? 1.15 : 0.75;

    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const x = u * width;

      // 2-stage harmonic domain warp approximation
      const qx = Math.sin(u * 4.2 + v * 2.1 + slowT * 0.8) * 0.45;
      const qy = Math.cos(u * 3.1 - v * 3.6 - slowT * 0.6) * 0.45;
      const warp =
        Math.sin((u * 5.2 + qx) * Math.PI + slowT) * 18 +
        Math.cos((v * 4.4 + qy) * Math.PI - slowT * 0.75) * 14 +
        Math.sin((u * 9.0 - v * 5.0 + qx * 1.4) + slowT * 0.5) * 6.5;

      let y = baseY + warp;

      if (pointerStrength > 0.001) {
        const dx = x - px;
        const dy = y - py;
        const d2 = dx * dx + dy * dy;
        const radius = Math.min(width, height) * 0.36;
        const influence = Math.exp(-d2 / (radius * radius)) * pointerStrength;
        y += Math.sin(Math.sqrt(d2) * 0.045 - time * 1.4) * 12 * influence + dy * 0.14 * influence;
      }

      if (c === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // Smooth 4-sided edge vignette to pure #FFFFFF
  const leftFade = ctx.createLinearGradient(0, 0, width * 0.14, 0);
  leftFade.addColorStop(0, '#FFFFFF');
  leftFade.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = leftFade;
  ctx.fillRect(0, 0, width * 0.14, height);

  const rightFade = ctx.createLinearGradient(width * 0.86, 0, width, 0);
  rightFade.addColorStop(0, 'rgba(255, 255, 255, 0)');
  rightFade.addColorStop(1, '#FFFFFF');
  ctx.fillStyle = rightFade;
  ctx.fillRect(width * 0.86, 0, width * 0.14, height);

  const topFade = ctx.createLinearGradient(0, 0, 0, height * 0.22);
  topFade.addColorStop(0, '#FFFFFF');
  topFade.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = topFade;
  ctx.fillRect(0, 0, width, height * 0.22);

  const bottomFade = ctx.createLinearGradient(0, height * 0.78, 0, height);
  bottomFade.addColorStop(0, 'rgba(255, 255, 255, 0)');
  bottomFade.addColorStop(1, '#FFFFFF');
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, height * 0.78, width, height * 0.22);
}

export function SculpturalShaderCanvas({ className }: SculpturalShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // 1. State variables declared up front
    let rafId: number | null = null;
    let isDisposed = false;
    let isVisible = true;
    let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true;
    let cssWidth = 0;
    let cssHeight = 0;
    let pixelWidth = 0;
    let pixelHeight = 0;
    let elapsedTime = STATIC_EQUILIBRIUM_TIME;
    let lastFrameTimestamp = 0;

    const motionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let prefersReducedMotion = motionQuery ? motionQuery.matches : false;

    // Critically damped spring state for pointer (normalized UV, Y-up for WebGL)
    let pointerX = 0.5;
    let pointerY = 0.5;
    let pointerVx = 0;
    let pointerVy = 0;
    let targetPointerX = 0.5;
    let targetPointerY = 0.5;

    let pointerStrength = 0;
    let pointerStrengthV = 0;
    let targetPointerStrength = 0;

    // 2. Attempt native WebGL2 initialization; fall back cleanly to 2D canvas
    let gl: WebGL2RenderingContext | null = null;
    let programResources: {
      program: WebGLProgram;
      vertexShader: WebGLShader;
      fragmentShader: WebGLShader;
    } | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let uResolutionLoc: WebGLUniformLocation | null = null;
    let uTimeLoc: WebGLUniformLocation | null = null;
    let uPointerLoc: WebGLUniformLocation | null = null;
    let uPointerStrengthLoc: WebGLUniformLocation | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    const initWebGL = (): boolean => {
      try {
        const context = canvas.getContext('webgl2', {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: 'default',
          preserveDrawingBuffer: false,
        });
        if (!context) return false;

        const created = createShaderProgram(
          context,
          VERTEX_SHADER_SOURCE,
          FRAGMENT_SHADER_SOURCE
        );
        if (!created) return false;

        const vertexArray = context.createVertexArray();
        if (!vertexArray) {
          context.deleteProgram(created.program);
          context.deleteShader(created.vertexShader);
          context.deleteShader(created.fragmentShader);
          return false;
        }

        gl = context;
        programResources = created;
        vao = vertexArray;
        uResolutionLoc = gl.getUniformLocation(created.program, 'u_resolution');
        uTimeLoc = gl.getUniformLocation(created.program, 'u_time');
        uPointerLoc = gl.getUniformLocation(created.program, 'u_pointer');
        uPointerStrengthLoc = gl.getUniformLocation(created.program, 'u_pointerStrength');
        return true;
      } catch {
        return false;
      }
    };

    const disposeWebGL = () => {
      if (gl) {
        if (vao) {
          gl.deleteVertexArray(vao);
          vao = null;
        }
        if (programResources) {
          gl.deleteProgram(programResources.program);
          gl.deleteShader(programResources.vertexShader);
          gl.deleteShader(programResources.fragmentShader);
          programResources = null;
        }
        uResolutionLoc = null;
        uTimeLoc = null;
        uPointerLoc = null;
        uPointerStrengthLoc = null;
      }
    };

    const usingWebGL = initWebGL();
    if (!usingWebGL) {
      ctx2d = canvas.getContext('2d', { alpha: false });
    }

    // 3. Render & sizing functions
    const renderFrame = (timeValue: number) => {
      if (isDisposed || pixelWidth <= 0 || pixelHeight <= 0) return;

      if (gl && programResources && vao && !gl.isContextLost()) {
        gl.viewport(0, 0, pixelWidth, pixelHeight);
        gl.useProgram(programResources.program);
        gl.bindVertexArray(vao);

        if (uResolutionLoc) {
          gl.uniform2f(uResolutionLoc, pixelWidth, pixelHeight);
        }
        if (uTimeLoc) {
          gl.uniform1f(uTimeLoc, timeValue);
        }
        if (uPointerLoc) {
          gl.uniform2f(uPointerLoc, pointerX, pointerY);
        }
        if (uPointerStrengthLoc) {
          gl.uniform1f(uPointerStrengthLoc, pointerStrength);
        }

        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindVertexArray(null);
      } else if (ctx2d) {
        const dpr = cssWidth > 0 ? pixelWidth / cssWidth : 1;
        ctx2d.save();
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawFallbackTopography(
          ctx2d,
          cssWidth,
          cssHeight,
          timeValue,
          pointerX,
          pointerY,
          pointerStrength
        );
        ctx2d.restore();
      }
    };

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const nextCssWidth = Math.max(1, Math.round(rect.width));
      const nextCssHeight = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextPixelWidth = Math.max(1, Math.round(nextCssWidth * dpr));
      const nextPixelHeight = Math.max(1, Math.round(nextCssHeight * dpr));

      if (
        nextCssWidth === cssWidth &&
        nextCssHeight === cssHeight &&
        nextPixelWidth === pixelWidth &&
        nextPixelHeight === pixelHeight
      ) {
        return;
      }

      cssWidth = nextCssWidth;
      cssHeight = nextCssHeight;
      pixelWidth = nextPixelWidth;
      pixelHeight = nextPixelHeight;

      canvas.width = pixelWidth;
      canvas.height = pixelHeight;

      // Render immediately so static & resized states never flash blank
      renderFrame(prefersReducedMotion ? STATIC_EQUILIBRIUM_TIME : elapsedTime);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      rafId = null;
      if (isDisposed || prefersReducedMotion || !isVisible || !isTabVisible) {
        return;
      }

      if (lastFrameTimestamp === 0) {
        lastFrameTimestamp = now;
      }
      // Clamp dt to 50ms so tab switches or frame stalls never cause spring instability
      const dt = Math.min(Math.max((now - lastFrameTimestamp) / 1000, 0.001), 0.05);
      lastFrameTimestamp = now;

      elapsedTime += dt;

      // Smooth pointer coordinates & intensity with critically damped springs
      [pointerX, pointerVx] = stepCriticallyDampedSpring(
        pointerX,
        pointerVx,
        targetPointerX,
        9.0,
        dt
      );
      [pointerY, pointerVy] = stepCriticallyDampedSpring(
        pointerY,
        pointerVy,
        targetPointerY,
        9.0,
        dt
      );
      [pointerStrength, pointerStrengthV] = stepCriticallyDampedSpring(
        pointerStrength,
        pointerStrengthV,
        targetPointerStrength,
        6.5,
        dt
      );

      renderFrame(elapsedTime);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      if (isDisposed) return;

      if (prefersReducedMotion) {
        stopLoop();
        pointerStrength = 0;
        pointerStrengthV = 0;
        targetPointerStrength = 0;
        renderFrame(STATIC_EQUILIBRIUM_TIME);
        return;
      }

      if (isVisible && isTabVisible) {
        if (rafId === null) {
          lastFrameTimestamp = 0;
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    // 4. Event handlers & observers
    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = (event.clientX - rect.left) / rect.width;
      const ny = 1 - (event.clientY - rect.top) / rect.height;

      targetPointerX = Math.min(Math.max(nx, 0), 1);
      targetPointerY = Math.min(Math.max(ny, 0), 1);
      targetPointerStrength = 1;
    };

    const handlePointerLeave = () => {
      targetPointerStrength = 0;
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncPlayback();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      syncPlayback();
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      stopLoop();
    };

    const handleContextRestored = () => {
      disposeWebGL();
      const restored = initWebGL();
      if (!restored) {
        gl = null;
        ctx2d = canvas.getContext('2d', { alpha: false });
      }
      renderFrame(prefersReducedMotion ? STATIC_EQUILIBRIUM_TIME : elapsedTime);
      syncPlayback();
    };

    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    container.addEventListener('pointercancel', handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    if (motionQuery) {
      motionQuery.addEventListener('change', handleMotionChange);
    }

    // Initial measure + render + playback sync
    updateCanvasSize();
    syncPlayback();

    return () => {
      isDisposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointercancel', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      if (motionQuery) {
        motionQuery.removeEventListener('change', handleMotionChange);
      }
      disposeWebGL();
      gl = null;
      ctx2d = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Liquid topography — sculptural generative contour field"
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(240px, 34vw, 380px)',
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
        touchAction: 'pan-y',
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

export default SculpturalShaderCanvas;
