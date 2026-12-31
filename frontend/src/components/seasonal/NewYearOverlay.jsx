import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Seasonal 3D New Year 2027 Overlay (Late December – January)
 * -----------------------------------------------------------
 * Sleek dark-monochrome, silver & ice-white WebGL celebration:
 * - Graceful 3D fireworks with rising light trails, spherical/ring bursts,
 *   drag, gravity, and twinkling decay positioned around the viewport margins.
 * - Minimal, dismissible glassmorphic 2027 countdown / greeting pill.
 *
 * Easy removal after January:
 * 1. Delete `frontend/src/components/seasonal/NewYearOverlay.jsx`
 * 2. Remove the import & `<NewYearOverlay />` line from `Layout.jsx`
 */

const TARGET_YEAR = 2027;
const SPARK_COUNT = 460;

// Sleek monochrome silver, platinum & ice-blue palettes (matching Messiora brand)
const PALETTES = [
  [new THREE.Color('#ffffff'), new THREE.Color('#e4e4e7'), new THREE.Color('#a1a1aa')],
  [new THREE.Color('#e4e4e7'), new THREE.Color('#ffffff'), new THREE.Color('#93c5fd')],
  [new THREE.Color('#f4f4f5'), new THREE.Color('#ffffff'), new THREE.Color('#c7d2fe')],
  [new THREE.Color('#e0f2fe'), new THREE.Color('#ffffff'), new THREE.Color('#7dd3fc')],
];

/* ─────────────── Deterministic PRNG for Pure Initial Buffers ─────────────── */
function createSeededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createInitialSparkBuffers() {
  const pos = new Float32Array(SPARK_COUNT * 3);
  const col = new Float32Array(SPARK_COUNT * 3);
  const sz = new Float32Array(SPARK_COUNT);
  const alpha = new Float32Array(SPARK_COUNT);

  for (let i = 0; i < SPARK_COUNT; i++) {
    pos[i * 3 + 1] = -999;
    alpha[i] = 0;
  }

  return { pos, col, sz, alpha };
}

function createInitialSparkPool() {
  const rand = createSeededRandom(20270202);
  return Array.from({ length: SPARK_COUNT }, () => ({
    active: false,
    vx: 0,
    vy: 0,
    vz: 0,
    age: 0,
    life: 1,
    drag: 1.8,
    gravity: 1.2,
    baseSize: 1.0,
    twinkle: false,
    phase: rand() * Math.PI * 2,
  }));
}

/* ─────────────── Shared Glowing Particle Shader ─────────────── */
function createGlowPointMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aAlpha;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * (260.0 / max(1.0, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        float core = smoothstep(0.5, 0.04, d);
        float hotCenter = smoothstep(0.22, 0.0, d);
        vec3 finalColor = mix(vColor, vec3(1.0), hotCenter * 0.65);
        float alpha = pow(core, 1.6) * vAlpha;

        gl_FragColor = vec4(finalColor, alpha);
      }
    `,
  });
}

/* ─────────────── 3D Fireworks Scene ─────────────── */
function FireworksScene({ burstTriggerRef }) {
  const { viewport } = useThree();
  const pointsRef = useRef();

  const sparkMaterial = useMemo(() => createGlowPointMaterial(), []);
  const initialBuffers = useMemo(() => createInitialSparkBuffers(), []);

  useEffect(() => {
    return () => {
      sparkMaterial.dispose();
    };
  }, [sparkMaterial]);

  // Mutable simulation state stored in refs (safe under React 19 immutability rules)
  const sparksRef = useRef(null);
  if (sparksRef.current === null) {
    sparksRef.current = createInitialSparkPool();
  }

  const rocketsRef = useRef([]);
  const sparkCursorRef = useRef(0);
  const burstCounterRef = useRef(0);
  const nextLaunchRef = useRef(0.75);

  const allocSpark = useCallback(
    (x, y, z, vx, vy, vz, color, size, life, drag = 1.6, gravity = 1.15, twinkle = true) => {
      const pts = pointsRef.current;
      if (!pts) return;

      const idx = sparkCursorRef.current % SPARK_COUNT;
      sparkCursorRef.current = idx + 1;

      const s = sparksRef.current[idx];
      s.active = true;
      s.vx = vx;
      s.vy = vy;
      s.vz = vz;
      s.age = 0;
      s.life = life;
      s.drag = drag;
      s.gravity = gravity;
      s.baseSize = size;
      s.twinkle = twinkle;

      const attrs = pts.geometry.attributes;
      attrs.position.array[idx * 3] = x;
      attrs.position.array[idx * 3 + 1] = y;
      attrs.position.array[idx * 3 + 2] = z;

      attrs.aColor.array[idx * 3] = color.r;
      attrs.aColor.array[idx * 3 + 1] = color.g;
      attrs.aColor.array[idx * 3 + 2] = color.b;
      attrs.aColor.needsUpdate = true;

      attrs.aSize.array[idx] = size;
      attrs.aAlpha.array[idx] = 1;
    },
    []
  );

  const detonate = useCallback(
    (x, y, z, palette) => {
      burstCounterRef.current += 1;
      const isRing = burstCounterRef.current % 3 === 0;
      const count = isRing ? 52 : 66;
      const flashColor = palette[1];

      // Center flash
      allocSpark(x, y, z, 0, 0, 0, flashColor, 4.4, 0.24, 0.2, 0, false);

      for (let i = 0; i < count; i++) {
        let dirX;
        let dirY;
        let dirZ;
        let speed;

        if (isRing) {
          const theta = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
          const tilt = 0.35;
          dirX = Math.cos(theta);
          dirY = Math.sin(theta) * Math.cos(tilt);
          dirZ = Math.sin(theta) * Math.sin(tilt);
          speed = 2.7 + Math.random() * 0.45;
        } else {
          // Uniform 3D sphere distribution
          const u = Math.random();
          const v = Math.random();
          const theta = 2 * Math.PI * u;
          const phi = Math.acos(2 * v - 1);
          dirX = Math.sin(phi) * Math.cos(theta);
          dirY = Math.sin(phi) * Math.sin(theta);
          dirZ = Math.cos(phi);
          speed = 1.6 + Math.random() * 2.1;
        }

        const c = palette[i % palette.length];
        const size = 0.9 + Math.random() * 1.15;
        const life = 1.25 + Math.random() * 0.9;
        allocSpark(
          x,
          y,
          z,
          dirX * speed,
          dirY * speed,
          dirZ * speed,
          c,
          size,
          life,
          1.45 + Math.random() * 0.55,
          0.95 + Math.random() * 0.35,
          true
        );
      }
    },
    [allocSpark]
  );

  const launchRocket = useCallback(
    (preferSide = null) => {
      const halfW = Math.max(viewport.width * 0.46, 3.8);
      const halfH = Math.max(viewport.height * 0.46, 2.8);

      // Keep bursts mostly in the upper left/right margins so main copy stays legible
      const side = preferSide ?? (Math.random() > 0.5 ? 1 : -1);
      const targetX = side * (halfW * (0.42 + Math.random() * 0.44));
      const targetY = halfH * (0.18 + Math.random() * 0.58);
      const targetZ = -1.2 + Math.random() * 1.2;

      const startX = targetX + (Math.random() - 0.5) * 1.4;
      const startY = -halfH - 0.8;
      const duration = 0.72 + Math.random() * 0.28;
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];

      rocketsRef.current.push({
        x: startX,
        y: startY,
        z: targetZ,
        startX,
        startY,
        targetX,
        targetY,
        age: 0,
        duration,
        trailTimer: 0,
        palette,
      });
    },
    [viewport.height, viewport.width]
  );

  // Expose manual celebratory trigger to the badge pill
  useEffect(() => {
    if (!burstTriggerRef) return;
    burstTriggerRef.current = () => {
      launchRocket(-1);
      launchRocket(1);
    };
  }, [burstTriggerRef, launchRocket]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    // Periodic rocket launches
    nextLaunchRef.current -= dt;
    if (nextLaunchRef.current <= 0) {
      launchRocket();
      nextLaunchRef.current = 2.5 + Math.random() * 1.7;
    }

    // Update rising rockets
    const rockets = rocketsRef.current;
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.age += dt;
      const p = Math.min(1, r.age / r.duration);
      const eased = 1 - Math.pow(1 - p, 2.2);

      r.x = THREE.MathUtils.lerp(r.startX, r.targetX, eased);
      r.y = THREE.MathUtils.lerp(r.startY, r.targetY, eased);

      // Emit thin golden rocket tail sparks
      r.trailTimer += dt;
      if (r.trailTimer >= 0.025) {
        r.trailTimer = 0;
        allocSpark(
          r.x,
          r.y,
          r.z,
          (Math.random() - 0.5) * 0.25,
          -0.6 - Math.random() * 0.4,
          (Math.random() - 0.5) * 0.2,
          r.palette[0],
          0.95,
          0.32,
          1.2,
          0.4,
          false
        );
      }

      if (p >= 1) {
        detonate(r.targetX, r.targetY, r.z, r.palette);
        rockets.splice(i, 1);
      }
    }

    // Update firework sparks
    const sparks = sparksRef.current;
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      const sizeAttr = pointsRef.current.geometry.attributes.aSize;
      const alphaAttr = pointsRef.current.geometry.attributes.aAlpha;
      const pos = posAttr.array;
      const sz = sizeAttr.array;
      const alpha = alphaAttr.array;

      for (let i = 0; i < SPARK_COUNT; i++) {
        const s = sparks[i];
        if (!s.active) continue;

        s.age += dt;
        if (s.age >= s.life) {
          s.active = false;
          alpha[i] = 0;
          pos[i * 3 + 1] = -999;
          continue;
        }

        const dragFactor = Math.exp(-s.drag * dt);
        s.vx *= dragFactor;
        s.vy = s.vy * dragFactor - s.gravity * dt;
        s.vz *= dragFactor;

        pos[i * 3] += s.vx * dt;
        pos[i * 3 + 1] += s.vy * dt;
        pos[i * 3 + 2] += s.vz * dt;

        const progress = s.age / s.life;
        const fade = Math.pow(1 - progress, 1.55);
        const flicker = s.twinkle ? 0.65 + 0.35 * Math.sin(t * 22 + s.phase) : 1;

        alpha[i] = fade * flicker * 0.92;
        sz[i] = s.baseSize * (1 - progress * 0.45);
      }

      posAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef} material={sparkMaterial}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={SPARK_COUNT} array={initialBuffers.pos} itemSize={3} />
        <bufferAttribute attach="attributes-aColor" count={SPARK_COUNT} array={initialBuffers.col} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={SPARK_COUNT} array={initialBuffers.sz} itemSize={1} />
        <bufferAttribute attach="attributes-aAlpha" count={SPARK_COUNT} array={initialBuffers.alpha} itemSize={1} />
      </bufferGeometry>
    </points>
  );
}

/* ─────────────── Minimal Dismissible 2027 Countdown / Greeting Pill ─────────────── */
function getTimeRemaining() {
  const target = new Date(TARGET_YEAR, 0, 1, 0, 0, 0).getTime();
  const diff = target - Date.now();
  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function NewYearBadge({ onCelebrate }) {
  const [dismissed, setDismissed] = useState(false);
  const [remaining, setRemaining] = useState(() => getTimeRemaining());

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(getTimeRemaining());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[46] pointer-events-auto">
      <div className="group flex items-center gap-2.5 rounded-full bg-neutral-950/80 backdrop-blur-md border border-white/15 px-3.5 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.55),0_0_24px_rgba(255,255,255,0.06)]">
        <button
          type="button"
          onClick={onCelebrate}
          title="Launch fireworks"
          className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/75 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>

          {remaining ? (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold tracking-wider uppercase text-white">
                {TARGET_YEAR}
              </span>
              <span className="text-neutral-500">•</span>
              <span className="font-mono tabular-nums text-neutral-200 tracking-tight">
                {remaining.days > 0 ? `${remaining.days}d ` : ''}
                {pad2(remaining.hours)}h {pad2(remaining.minutes)}m {pad2(remaining.seconds)}s
              </span>
            </div>
          ) : (
            <span className="text-xs font-medium tracking-wide bg-gradient-to-r from-neutral-200 via-white to-neutral-300 bg-clip-text text-transparent">
              Happy New Year {TARGET_YEAR}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss New Year banner"
          className="ml-0.5 flex h-5 w-5 items-center justify-center rounded-full text-neutral-500 hover:text-neutral-200 hover:bg-white/10 transition-colors cursor-pointer text-xs leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
}

/* ─────────────── Main Export ─────────────── */
const NewYearOverlay = () => {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const burstTriggerRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleCelebrate = useCallback(() => {
    if (burstTriggerRef.current) {
      burstTriggerRef.current();
    }
  }, []);

  return (
    <>
      {!reducedMotion && (
        <div
          className="fixed inset-0 pointer-events-none z-[45] overflow-hidden select-none"
          aria-hidden="true"
        >
          <Canvas
            camera={{ position: [0, 0, 10], fov: 50 }}
            gl={{
              antialias: false,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            dpr={1}
            style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
          >
            <FireworksScene burstTriggerRef={burstTriggerRef} />
          </Canvas>
        </div>
      )}

      <NewYearBadge onCelebrate={handleCelebrate} />
    </>
  );
};

export default NewYearOverlay;
