import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ─────────────── Shape generators ─────────────── */
const PARTICLE_COUNT = 1200;

function generateSphere(count, radius = 3.2) {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const r = radius * (0.96 + Math.random() * 0.04);
    positions[i * 3] = Math.cos(theta) * rAtY * r;
    positions[i * 3 + 1] = y * r;
    positions[i * 3 + 2] = Math.sin(theta) * rAtY * r;
  }
  return positions;
}

function generateGrid(count) {
  const positions = new Float32Array(count * 3);
  const cols = Math.ceil(Math.sqrt(count));
  const spacing = 0.22;
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    positions[i * 3] = (col - cols / 2) * spacing;
    positions[i * 3 + 1] = (row - cols / 2) * spacing;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
  }
  return positions;
}

function generateDNA(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 8;
    const y = (i / count - 0.5) * 10;
    const strand = i % 2 === 0 ? 1 : -1;
    const r = 2.0;
    positions[i * 3] = Math.cos(t) * r * strand;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(t) * r * strand;
  }
  return positions;
}

function generateStarburst(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const angle2 = Math.random() * Math.PI * 2;
    const dist = Math.pow(Math.random(), 0.3) * 6;
    positions[i * 3] = Math.cos(angle) * Math.cos(angle2) * dist;
    positions[i * 3 + 1] = Math.sin(angle2) * dist;
    positions[i * 3 + 2] = Math.sin(angle) * Math.cos(angle2) * dist;
  }
  return positions;
}

function generateTorus(count) {
  const positions = new Float32Array(count * 3);
  const R = 3.0;
  const r = 1.2;
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;
    positions[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
    positions[i * 3 + 1] = (R + r * Math.cos(v)) * Math.sin(u);
    positions[i * 3 + 2] = r * Math.sin(v);
  }
  return positions;
}

/* ─────────────── Particle system ─────────────── */
function ParticleField() {
  const pointsRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const { size, viewport } = useThree();

  // Generate all target shapes
  const shapes = useMemo(
    () => [
      generateSphere(PARTICLE_COUNT, 3.5),    // Hero - globe
      generateGrid(PARTICLE_COUNT),            // Services - matrix grid
      generateDNA(PARTICLE_COUNT),             // Architecture - DNA helix
      generateTorus(PARTICLE_COUNT),           // About - torus/ring
      generateStarburst(PARTICLE_COUNT),       // CTA - starburst
    ],
    []
  );

  // Current positions + velocities
  const currentPositions = useMemo(() => {
    const p = new Float32Array(PARTICLE_COUNT * 3);
    // Start from sphere shape
    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
      p[i] = shapes[0][i];
    }
    return p;
  }, [shapes]);

  // Per-particle random offsets for organic feel
  const randoms = useMemo(() => {
    const r = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      r[i] = Math.random();
    }
    return r;
  }, []);

  // Colors
  const colors = useMemo(() => {
    const c = new Float32Array(PARTICLE_COUNT * 3);
    const color1 = new THREE.Color('#38bdf8'); // sky-400
    const color2 = new THREE.Color('#818cf8'); // indigo-400
    const color3 = new THREE.Color('#22d3ee'); // cyan-400
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = Math.random();
      const color = t < 0.5
        ? color1.clone().lerp(color2, t * 2)
        : color2.clone().lerp(color3, (t - 0.5) * 2);
      c[i * 3] = color.r;
      c[i * 3 + 1] = color.g;
      c[i * 3 + 2] = color.b;
    }
    return c;
  }, []);

  // Sizes per particle
  const sizes = useMemo(() => {
    const s = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      s[i] = Math.random() * 2.4 + 1.2;
    }
    return s;
  }, []);

  // Track mouse
  useEffect(() => {
    const handleMouse = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // Track scroll
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom shader material
  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: `
        attribute float aSize;
        attribute vec3 aColor;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uTime;
        uniform float uPixelRatio;

        void main() {
          vColor = aColor;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = length(mvPosition.xyz);
          vAlpha = smoothstep(24.0, 2.0, dist) * 0.95;
          gl_PointSize = aSize * uPixelRatio * (26.0 / max(-mvPosition.z, 1.0));
          gl_PointSize = clamp(gl_PointSize, 2.0, 14.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = 1.0 - smoothstep(0.0, 0.5, d);
          glow = pow(glow, 1.5);
          gl_FragColor = vec4(vColor, glow * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  // Target stage directions (0 = Center, +1 = Right, -1 = Left)
  const stageOffsets = useMemo(
    () => [
      { dir: -0.62, y: 0.1, z: 0 }, // 0: Hero (Left, unclipped)
      { dir: 1, y: 0.1, z: -0.5 },  // 1: Capabilities (Far Right)
      { dir: -1, y: 0, z: 0 },      // 2: Architecture (Far Left)
      { dir: 1, y: 0.1, z: -0.4 },  // 3: Why Messiora (Far Right)
      { dir: 0, y: 0, z: 0.4 },     // 4: CTA (Center)
    ],
    []
  );

  // Animate
  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.elapsedTime;
    const geo = pointsRef.current.geometry;
    const posArray = geo.attributes.position.array;

    // Determine which two shapes to lerp between based on scroll
    const totalShapes = shapes.length;
    const scrollPos = scrollRef.current * (totalShapes - 1);
    const shapeIndex = Math.min(Math.floor(scrollPos), totalShapes - 2);
    const lerpFactor = scrollPos - shapeIndex;

    const shapeA = shapes[shapeIndex];
    const shapeB = shapes[Math.min(shapeIndex + 1, totalShapes - 1)];

    // Smooth easing
    const easedLerp = lerpFactor * lerpFactor * (3 - 2 * lerpFactor); // smoothstep

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const rand = randoms[i];

      // Target position (lerp between two shapes)
      const tx = shapeA[i3] + (shapeB[i3] - shapeA[i3]) * easedLerp;
      const ty = shapeA[i3 + 1] + (shapeB[i3 + 1] - shapeA[i3 + 1]) * easedLerp;
      const tz = shapeA[i3 + 2] + (shapeB[i3 + 2] - shapeA[i3 + 2]) * easedLerp;

      // Organic floating motion
      const floatX = Math.sin(time * 0.3 + rand * 10) * 0.08;
      const floatY = Math.cos(time * 0.25 + rand * 12) * 0.08;
      const floatZ = Math.sin(time * 0.2 + rand * 8) * 0.05;

      // Smooth lerp current -> target (damping)
      const damping = 0.035;
      posArray[i3] += (tx + floatX - posArray[i3]) * damping;
      posArray[i3 + 1] += (ty + floatY - posArray[i3 + 1]) * damping;
      posArray[i3 + 2] += (tz + floatZ - posArray[i3 + 2]) * damping;
    }

    geo.attributes.position.needsUpdate = true;

    // Smoothly alternate X/Y/Z position between Far Left, Far Right, and Center on scroll
    const offsetA = stageOffsets[shapeIndex];
    const offsetB = stageOffsets[Math.min(shapeIndex + 1, totalShapes - 1)];

    // Push further to the sides on desktop while keeping mobile hero centered & cleanly scaled
    const isMobile = viewport.width < 9;
    const isTablet = viewport.width >= 9 && viewport.width < 14;
    const edgeSpread = isMobile
      ? viewport.width * 0.14
      : isTablet
      ? viewport.width * 0.24
      : viewport.width * 0.31;

    const nextIndex = Math.min(shapeIndex + 1, totalShapes - 1);
    const dirA = isMobile && shapeIndex === 0 ? 0 : offsetA.dir;
    const dirB = isMobile && nextIndex === 0 ? 0 : offsetB.dir;
    const targetDir = dirA + (dirB - dirA) * easedLerp;
    const targetPosX = targetDir * edgeSpread;
    const targetPosY = offsetA.y + (offsetB.y - offsetA.y) * easedLerp;
    const targetPosZ = offsetA.z + (offsetB.z - offsetA.z) * easedLerp;

    pointsRef.current.position.x += (targetPosX - pointsRef.current.position.x) * 0.045;
    pointsRef.current.position.y += (targetPosY - pointsRef.current.position.y) * 0.045;
    pointsRef.current.position.z += (targetPosZ - pointsRef.current.position.z) * 0.045;

    const mobileScale = Math.min(0.68, Math.max(0.46, (viewport.width * 0.76) / 7));
    const targetScale = isMobile ? mobileScale : isTablet ? 0.88 : 1;
    pointsRef.current.scale.x += (targetScale - pointsRef.current.scale.x) * 0.05;
    pointsRef.current.scale.y += (targetScale - pointsRef.current.scale.y) * 0.05;
    pointsRef.current.scale.z += (targetScale - pointsRef.current.scale.z) * 0.05;

    // Gentle continuous 3D rotation + mouse-driven tilt
    const targetRotY = time * 0.12 + mouseRef.current.x * 0.35;
    const targetRotX = mouseRef.current.y * 0.18;
    pointsRef.current.rotation.y += (targetRotY - pointsRef.current.rotation.y) * 0.04;
    pointsRef.current.rotation.x += (targetRotX - pointsRef.current.rotation.x) * 0.04;

    // Update time uniform
    shaderMaterial.uniforms.uTime.value = time;
  });

  return (
    <points ref={pointsRef} material={shaderMaterial}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={currentPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={PARTICLE_COUNT}
          array={sizes}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aColor"
          count={PARTICLE_COUNT}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
    </points>
  );
}

/* ─────────────── Connection Lines ─────────────── */
function ConnectionLines() {
  const lineRef = useRef();
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { linePositions, lineCount } = useMemo(() => {
    // Pre-generate some connection lines
    const maxLines = 120;
    const positions = new Float32Array(maxLines * 6); // 2 points per line, 3 coords each
    return { linePositions: positions, lineCount: maxLines };
  }, []);

  useFrame(() => {
    if (!lineRef.current) return;
    // Fade lines opacity based on scroll and hide completely once faded
    const opacity = Math.max(0, 0.16 - scrollRef.current * 0.14);
    lineRef.current.visible = opacity > 0.005;
    lineRef.current.material.opacity = opacity;
  });

  // Generate wide, horizon-faded architectural floor grid
  const { gridPositions, gridColors } = useMemo(() => {
    const positions = [];
    const colors = [];
    const halfW = 34;
    const zMin = -18;
    const zMax = 10;
    const y = -5.2;
    const divX = 44;
    const divZ = 22;
    const stepX = (halfW * 2) / divX;
    const stepZ = (zMax - zMin) / divZ;

    const pushVertex = (vx, vz) => {
      positions.push(vx, y, vz);
      // Smoothly fade toward the horizon (zMin) and outer edges (halfW)
      const zNorm = Math.max(0, Math.min(1, (vz - zMin) / (zMax - zMin)));
      const xNorm = 1 - Math.pow(Math.abs(vx) / halfW, 2);
      const intensity = Math.pow(zNorm, 1.3) * Math.max(0, xNorm);
      // Sky-blue (#38bdf8) scaled by intensity (blacks out seamlessly in AdditiveBlending)
      colors.push(0.22 * intensity, 0.74 * intensity, 0.97 * intensity);
    };

    // Horizontal lines (along X, split into segments for smooth edge fade)
    for (let iz = 0; iz <= divZ; iz++) {
      const z = zMin + iz * stepZ;
      for (let ix = 0; ix < divX; ix++) {
        const x1 = -halfW + ix * stepX;
        const x2 = x1 + stepX;
        pushVertex(x1, z);
        pushVertex(x2, z);
      }
    }

    // Depth lines (along Z, split into segments for smooth horizon fade)
    for (let ix = 0; ix <= divX; ix++) {
      const x = -halfW + ix * stepX;
      for (let iz = 0; iz < divZ; iz++) {
        const z1 = zMin + iz * stepZ;
        const z2 = z1 + stepZ;
        pushVertex(x, z1);
        pushVertex(x, z2);
      }
    }

    return {
      gridPositions: new Float32Array(positions),
      gridColors: new Float32Array(colors),
    };
  }, []);

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={gridPositions.length / 3}
          array={gridPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={gridColors.length / 3}
          array={gridColors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.16}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

/* ─────────────── Main Canvas Component ─────────────── */
export default function ScrollParticles() {
  return (
    <div className="fixed inset-0 z-[1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={1}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.3} />
        <ParticleField />
        <ConnectionLines />
      </Canvas>
    </div>
  );
}
