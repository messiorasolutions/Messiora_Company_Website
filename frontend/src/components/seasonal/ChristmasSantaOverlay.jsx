import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import messioraLogoUrl from '../../assets/MESSIORA.webp';

/**
 * Seasonal 3D Christmas Overlay (December)
 * ----------------------------------------
 * True 3D WebGL flying Santa in a sleigh smoothly banking around the screen,
 * tossing 3D clusters ("pokurak") of crystalline Messiora "M" logos with
 * stardust trails and 3D snowfall.
 *
 * Easy removal after December:
 * 1. Delete `frontend/src/components/seasonal/ChristmasSantaOverlay.jsx`
 * 2. Remove the import & `<ChristmasSantaOverlay />` line from `Layout.jsx`
 */

const LOGO_POOL_SIZE = 18;
const CLUSTER_MIN = 5;
const CLUSTER_MAX = 7;
const THROW_INTERVAL = 2.65; // seconds between cluster throws
const SNOW_COUNT = 120;
const TRAIL_COUNT = 90;

/* ─────────────── Cropped Messiora "M" Canvas Texture ─────────────── */
// MESSIORA.png is 707x710; the crystalline "M" mark occupies rows 0..493 (gap 494..525).
const M_CROP_RATIO = 0.704;
const M_ASPECT = 707 / (710 * M_CROP_RATIO); // ~1.414

function useMessioraMTexture() {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = messioraLogoUrl;

    img.onload = () => {
      if (!active) return;
      const cropH = Math.floor(img.height * M_CROP_RATIO);
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = Math.round(512 / (img.width / cropH));
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, img.width, cropH, 0, 0, canvas.width, canvas.height);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      setTexture(tex);
    };

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  return texture;
}

/* ─────────────── 3D Sleigh, Antlers & Reins Geometries ─────────────── */
function createSleighGeometries() {
  // Ornate Victorian curved sleigh side panel with high rolled backrest
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-1.02, 0.34);
  hullShape.bezierCurveTo(-1.08, -0.22, -0.68, -0.44, -0.15, -0.44);
  hullShape.lineTo(0.62, -0.44);
  hullShape.bezierCurveTo(0.95, -0.44, 1.12, -0.16, 1.04, 0.14);
  hullShape.bezierCurveTo(0.98, 0.28, 0.84, 0.3, 0.74, 0.16);
  hullShape.bezierCurveTo(0.56, -0.06, -0.22, -0.06, -0.58, 0.32);
  hullShape.bezierCurveTo(-0.76, 0.52, -0.98, 0.52, -1.02, 0.34);
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.78,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.045,
    bevelSegments: 4,
    curveSegments: 20,
  });
  hullGeo.translate(0, 0, -0.39);

  // Ornate golden rim along the curved top edge of the sleigh
  const rimCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.02, 0.38, 0),
    new THREE.Vector3(-0.76, 0.45, 0),
    new THREE.Vector3(-0.5, 0.24, 0),
    new THREE.Vector3(-0.1, 0.01, 0),
    new THREE.Vector3(0.42, 0.01, 0),
    new THREE.Vector3(0.76, 0.18, 0),
    new THREE.Vector3(1.01, 0.22, 0),
  ]);
  const rimGeo = new THREE.TubeGeometry(rimCurve, 28, 0.032, 8, false);

  // Curved golden runners with ornate curled front scroll
  const runnerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.14, -0.56, 0),
    new THREE.Vector3(-0.62, -0.7, 0),
    new THREE.Vector3(0.46, -0.7, 0),
    new THREE.Vector3(1.04, -0.58, 0),
    new THREE.Vector3(1.26, -0.3, 0),
    new THREE.Vector3(1.12, -0.14, 0),
    new THREE.Vector3(0.98, -0.24, 0),
  ]);
  const runnerGeo = new THREE.TubeGeometry(runnerCurve, 32, 0.042, 10, false);

  // Drooping 3D Santa hat cone curve
  const hatCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.0, 0),
    new THREE.Vector3(-0.04, 0.22, 0),
    new THREE.Vector3(-0.18, 0.34, 0),
    new THREE.Vector3(-0.34, 0.26, 0),
    new THREE.Vector3(-0.4, 0.14, 0),
  ]);
  const hatGeo = new THREE.TubeGeometry(hatCurve, 18, 0.14, 12, false);
  const pos = hatGeo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const ringIdx = Math.floor(i / 13);
    const t = ringIdx / 18;
    const center = hatCurve.getPoint(Math.min(1, t));
    const scale = Math.max(0.18, 1 - t * 0.84);
    v.sub(center).multiplyScalar(scale).add(center);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  hatGeo.computeVertexNormals();

  // Majestic golden branching antler (main beam + 3 sweeping tines)
  const antlerMain = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.04, 0.16, 0.06),
      new THREE.Vector3(-0.02, 0.34, 0.14),
      new THREE.Vector3(0.08, 0.5, 0.18),
      new THREE.Vector3(0.18, 0.62, 0.16),
    ]),
    16,
    0.018,
    7,
    false
  );
  const antlerTine1 = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.03, 0.16, 0.06),
      new THREE.Vector3(0.08, 0.24, 0.1),
      new THREE.Vector3(0.16, 0.34, 0.12),
    ]),
    10,
    0.013,
    6,
    false
  );
  const antlerTine2 = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.01, 0.33, 0.14),
      new THREE.Vector3(-0.08, 0.45, 0.2),
      new THREE.Vector3(-0.04, 0.56, 0.23),
    ]),
    10,
    0.012,
    6,
    false
  );
  const antlerTine3 = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.07, 0.48, 0.18),
      new THREE.Vector3(0.01, 0.59, 0.22),
    ]),
    8,
    0.011,
    6,
    false
  );

  // Graceful curved reins from Santa's left hand to both reindeer harnesses
  const reinRight = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.56, 0.34, -0.14),
      new THREE.Vector3(1.15, 0.14, 0.1),
      new THREE.Vector3(1.78, 0.16, 0.28),
      new THREE.Vector3(2.26, 0.32, 0.34),
    ]),
    18,
    0.013,
    6,
    false
  );
  const reinLeft = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.56, 0.34, -0.18),
      new THREE.Vector3(1.08, 0.14, -0.26),
      new THREE.Vector3(1.62, 0.2, -0.32),
      new THREE.Vector3(2.06, 0.36, -0.34),
    ]),
    18,
    0.013,
    6,
    false
  );

  return {
    hullGeo,
    rimGeo,
    runnerGeo,
    hatGeo,
    antlerMain,
    antlerTine1,
    antlerTine2,
    antlerTine3,
    reinRight,
    reinLeft,
  };
}

/* ─────────────── Animated 3D Galloping Reindeer ─────────────── */
function Reindeer3D({ position, phase = 0, isRudolph = false, geometries, materials }) {
  const rootRef = useRef();
  const neckRef = useRef();
  const legFLRef = useRef();
  const legFRRef = useRef();
  const legBLRef = useRef();
  const legBRRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime * 6.8 + phase;
    const gallop = Math.sin(t);
    const gallopOffset = Math.sin(t + 0.55);

    if (rootRef.current) {
      rootRef.current.position.y = position[1] + Math.sin(t) * 0.085;
      rootRef.current.rotation.z = Math.cos(t) * 0.09 + 0.08; // leaping upward tilt
    }
    if (neckRef.current) {
      neckRef.current.rotation.z = -0.18 + Math.sin(t - 0.6) * 0.08;
    }
    // Natural mid-air reindeer gallop cycle
    if (legFLRef.current) legFLRef.current.rotation.z = 0.48 + gallop * 0.65;
    if (legFRRef.current) legFRRef.current.rotation.z = 0.48 + gallopOffset * 0.65;
    if (legBLRef.current) legBLRef.current.rotation.z = -0.52 - gallop * 0.6;
    if (legBRRef.current) legBRRef.current.rotation.z = -0.52 - gallopOffset * 0.6;
  });

  return (
    <group ref={rootRef} position={position}>
      {/* Sleek Sculpted Chestnut Body */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={materials.deerBrown}>
        <capsuleGeometry args={[0.19, 0.56, 10, 16]} />
      </mesh>
      {/* Fuller Chest & Hindquarters */}
      <mesh position={[0.24, 0.02, 0]} material={materials.deerBrown}>
        <sphereGeometry args={[0.2, 14, 14]} />
      </mesh>
      <mesh position={[-0.25, 0.01, 0]} material={materials.deerBrown}>
        <sphereGeometry args={[0.195, 14, 14]} />
      </mesh>
      {/* Creamy-White Chest Ruff & Belly */}
      <mesh position={[0.31, -0.02, 0]} scale={[0.9, 1.1, 0.92]} material={materials.deerCream}>
        <sphereGeometry args={[0.165, 12, 12]} />
      </mesh>
      {/* Fluffy White Tail */}
      <mesh position={[-0.44, 0.12, 0]} rotation={[0, 0, 0.6]} material={materials.furWhite}>
        <sphereGeometry args={[0.075, 10, 10]} />
      </mesh>

      {/* Ornate Red & Gold Sleigh Harness + Jingle Bells */}
      <mesh position={[0.22, 0.03, 0]} rotation={[0, Math.PI / 2, 0.35]} material={materials.harnessRed}>
        <torusGeometry args={[0.215, 0.03, 8, 20]} />
      </mesh>
      <mesh position={[-0.02, 0.0, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.harnessRed}>
        <torusGeometry args={[0.198, 0.026, 8, 20]} />
      </mesh>
      {/* Shiny Golden Jingle Bells around chest harness */}
      {[-0.17, -0.09, 0, 0.09, 0.17].map((zOff, idx) => (
        <mesh
          key={`bell-${idx}`}
          position={[0.36 - Math.abs(zOff) * 0.4, -0.06 - (0.17 - Math.abs(zOff)) * 0.35, zOff]}
          material={materials.gold}
        >
          <sphereGeometry args={[0.026, 8, 8]} />
        </mesh>
      ))}

      {/* Graceful Neck, Head & Majestic Golden Antlers */}
      <group ref={neckRef} position={[0.32, 0.14, 0]}>
        {/* Neck */}
        <mesh position={[0.08, 0.18, 0]} rotation={[0, 0, -0.34]} material={materials.deerBrown}>
          <capsuleGeometry args={[0.105, 0.3, 8, 12]} />
        </mesh>
        {/* Cream front neck fur */}
        <mesh position={[0.13, 0.14, 0]} rotation={[0, 0, -0.34]} material={materials.deerCream}>
          <capsuleGeometry args={[0.08, 0.24, 8, 10]} />
        </mesh>

        {/* Head */}
        <group position={[0.19, 0.38, 0]} rotation={[0, 0, 0.14]}>
          <mesh scale={[1.15, 0.92, 0.88]} material={materials.deerBrown}>
            <sphereGeometry args={[0.125, 14, 14]} />
          </mesh>
          {/* Tapered Muzzle */}
          <mesh position={[0.15, -0.035, 0]} rotation={[0, 0, Math.PI / 2 + 0.1]} material={materials.deerMuzzle}>
            <capsuleGeometry args={[0.058, 0.11, 8, 10]} />
          </mesh>
          {/* Nose (subtle glowing Rudolph nose on lead deer) */}
          <mesh position={[0.235, -0.03, 0]} material={isRudolph ? materials.rudolphNose : materials.hoof}>
            <sphereGeometry args={[0.034, 10, 10]} />
          </mesh>

          {/* Expressive Dark Eyes */}
          {[-0.085, 0.085].map((zOff) => (
            <group key={`deye-${zOff}`} position={[0.075, 0.035, zOff]}>
              <mesh material={materials.eye}>
                <sphereGeometry args={[0.022, 8, 8]} />
              </mesh>
              <mesh position={[0.015, 0.008, zOff > 0 ? 0.006 : -0.006]} material={materials.furWhite}>
                <sphereGeometry args={[0.007, 6, 6]} />
              </mesh>
            </group>
          ))}

          {/* Alert Pointed Ears */}
          {[-1, 1].map((side) => (
            <mesh
              key={`ear-${side}`}
              position={[-0.05, 0.09, side * 0.095]}
              rotation={[side * 0.45, 0, 0.5]}
              material={materials.deerBrown}
            >
              <coneGeometry args={[0.038, 0.13, 8]} />
            </mesh>
          ))}

          {/* Glowing Golden Branching Antlers (Left & Right) */}
          {[1, -1].map((side) => (
            <group
              key={`antler-${side}`}
              position={[0.01, 0.09, side * 0.04]}
              scale={[1, 1, side]}
            >
              <mesh geometry={geometries.antlerMain} material={materials.antlerGold} />
              <mesh geometry={geometries.antlerTine1} material={materials.antlerGold} />
              <mesh geometry={geometries.antlerTine2} material={materials.antlerGold} />
              <mesh geometry={geometries.antlerTine3} material={materials.antlerGold} />
            </group>
          ))}
        </group>
      </group>

      {/* 4 Articulated Galloping Legs */}
      {[
        { ref: legFLRef, pos: [0.24, -0.1, 0.11] },
        { ref: legFRRef, pos: [0.24, -0.1, -0.11] },
        { ref: legBLRef, pos: [-0.26, -0.1, 0.11] },
        { ref: legBRRef, pos: [-0.26, -0.1, -0.11] },
      ].map((leg, i) => (
        <group key={`leg-${i}`} ref={leg.ref} position={leg.pos}>
          {/* Upper leg */}
          <mesh position={[0, -0.15, 0]} material={materials.deerBrown}>
            <capsuleGeometry args={[0.044, 0.22, 6, 8]} />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0.03, -0.34, 0]} rotation={[0, 0, 0.16]} material={materials.deerBrown}>
            <capsuleGeometry args={[0.032, 0.2, 6, 8]} />
          </mesh>
          {/* Glossy dark hoof */}
          <mesh position={[0.055, -0.46, 0]} material={materials.hoof}>
            <cylinderGeometry args={[0.032, 0.038, 0.06, 8]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ─────────────── Crisp 6-Pointed Crystal Snowflake Sprite ─────────────── */
function createSnowflakeTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Soft icy outer glow
  const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, size * 0.46);
  glow.addColorStop(0, 'rgba(224, 242, 254, 0.55)');
  glow.addColorStop(0.5, 'rgba(186, 230, 253, 0.18)');
  glow.addColorStop(1, 'rgba(186, 230, 253, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.46, 0, Math.PI * 2);
  ctx.fill();

  // 6 symmetrical crystalline arms with delicate side branches
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#ffffff';
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(125, 211, 252, 0.9)';
  ctx.shadowBlur = 6;

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);

    // Main arm
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -48);
    ctx.stroke();

    // Inner V-branch
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(-10, -28);
    ctx.moveTo(0, -18);
    ctx.lineTo(10, -28);
    ctx.stroke();

    // Outer V-branch
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(-11, -42);
    ctx.moveTo(0, -32);
    ctx.lineTo(11, -42);
    ctx.stroke();

    // Tiny crystal tip diamond
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.arc(0, -48, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Center crystal star core
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* ─────────────── 3D Snowfall (Crystal Flakes + Soft Flurries) ─────────────── */
function Snowfall3D() {
  const pointsRef = useRef();
  const { viewport } = useThree();

  const flakeTexture = useMemo(() => createSnowflakeTexture(), []);

  useEffect(() => {
    return () => {
      flakeTexture.dispose();
    };
  }, [flakeTexture]);

  const { positions, seeds, sizes, types, rotSeeds } = useMemo(() => {
    const pos = new Float32Array(SNOW_COUNT * 3);
    const sd = new Float32Array(SNOW_COUNT * 3); // speed, phase, sway
    const sz = new Float32Array(SNOW_COUNT);
    const tp = new Float32Array(SNOW_COUNT); // 1 = crystal snowflake, 0 = soft flurry dot
    const rs = new Float32Array(SNOW_COUNT * 2); // initial angle, angular speed

    for (let i = 0; i < SNOW_COUNT; i++) {
      const isCrystal = i % 3 === 0; // ~33% crystal snowflakes, ~67% soft snow flurries
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7.5 - 0.6;

      sd[i * 3] = isCrystal ? 0.5 + Math.random() * 0.65 : 0.42 + Math.random() * 0.8;
      sd[i * 3 + 1] = Math.random() * Math.PI * 2;
      sd[i * 3 + 2] = 0.32 + Math.random() * 0.55;

      sz[i] = isCrystal ? 12.5 + Math.random() * 12.5 : 5.0 + Math.random() * 6.8;
      tp[i] = isCrystal ? 1.0 : 0.0;
      rs[i * 2] = Math.random() * Math.PI * 2;
      rs[i * 2 + 1] = (Math.random() > 0.5 ? 1 : -1) * (0.38 + Math.random() * 0.72);
    }
    return { positions: pos, seeds: sd, sizes: sz, types: tp, rotSeeds: rs };
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
          uTime: { value: 0 },
          uFlakeTex: { value: flakeTexture },
        },
        vertexShader: `
          attribute float aSize;
          attribute float aType;
          attribute vec2 aRot;
          varying float vAlpha;
          varying float vType;
          varying float vAngle;
          uniform float uPixelRatio;
          uniform float uTime;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            float depthScale = 9.5 / max(-mvPosition.z, 2.0);
            gl_PointSize = aSize * uPixelRatio * depthScale;
            gl_PointSize = clamp(gl_PointSize, 2.5, 32.0);
            vAlpha = clamp(smoothstep(-8.5, 2.5, position.z) * (aType > 0.5 ? 0.78 : 0.62), 0.2, 0.82);
            vType = aType;
            vAngle = aRot.x + uTime * aRot.y;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform sampler2D uFlakeTex;
          varying float vAlpha;
          varying float vType;
          varying float vAngle;
          void main() {
            if (vType > 0.5) {
              vec2 uv = gl_PointCoord - vec2(0.5);
              float c = cos(vAngle);
              float s = sin(vAngle);
              vec2 rotUv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c) + vec2(0.5);
              vec4 tex = texture2D(uFlakeTex, rotUv);
              if (tex.a < 0.03) discard;
              gl_FragColor = vec4(tex.rgb, tex.a * vAlpha);
            } else {
              float d = length(gl_PointCoord - vec2(0.5));
              if (d > 0.5) discard;
              float soft = pow(1.0 - smoothstep(0.0, 0.5, d), 1.6);
              gl_FragColor = vec4(0.92, 0.97, 1.0, soft * vAlpha);
            }
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [flakeTexture]
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    material.uniforms.uTime.value = t;

    const arr = pointsRef.current.geometry.attributes.position.array;
    const halfW = Math.max(viewport.width * 0.75, 10);
    const halfH = Math.max(viewport.height * 0.72, 7);

    for (let i = 0; i < SNOW_COUNT; i++) {
      const i3 = i * 3;
      const speed = seeds[i3];
      const phase = seeds[i3 + 1];
      const sway = seeds[i3 + 2];

      arr[i3 + 1] -= speed * dt;
      arr[i3] += Math.sin(t * 0.95 + phase) * sway * dt;

      if (arr[i3 + 1] < -halfH) {
        arr[i3 + 1] = halfH;
        arr[i3] = (Math.random() - 0.5) * halfW * 2;
      }
      if (arr[i3] > halfW) arr[i3] = -halfW;
      if (arr[i3] < -halfW) arr[i3] = halfW;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} material={material}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={SNOW_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={SNOW_COUNT} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aType" count={SNOW_COUNT} array={types} itemSize={1} />
        <bufferAttribute attach="attributes-aRot" count={SNOW_COUNT} array={rotSeeds} itemSize={2} />
      </bufferGeometry>
    </points>
  );
}

/* ─────────────── Main 3D Flying Santa + Cluster Thrower ─────────────── */
function SantaScene() {
  const { viewport } = useThree();

  const sleighRootRef = useRef();
  const santaTorsoRef = useRef();
  const throwingArmRef = useRef();
  const throwingElbowRef = useRef();
  const heldLogoRef = useRef();
  const hatPomRef = useRef();
  const handAnchorRef = useRef();

  // Logo pool refs (zero React re-renders per frame)
  const logoGroupRefs = useRef([]);
  const logoPool = useRef(
    Array.from({ length: LOGO_POOL_SIZE }, () => ({
      active: false,
      age: 0,
      life: 2.4,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      rotVel: new THREE.Vector3(),
      baseScale: 0.3,
    }))
  );
  const logoCursor = useRef(0);

  // Magic stardust trail & throw-burst particles
  const trailPointsRef = useRef();
  const trailPool = useRef(
    Array.from({ length: TRAIL_COUNT }, () => ({
      active: false,
      age: 0,
      life: 1.0,
      pos: new THREE.Vector3(0, -100, 0),
      vel: new THREE.Vector3(),
      size: 6,
      color: new THREE.Color('#38bdf8'),
    }))
  );
  const trailCursor = useRef(0);

  const trailBuffers = useMemo(() => {
    const pos = new Float32Array(TRAIL_COUNT * 3);
    const col = new Float32Array(TRAIL_COUNT * 3);
    const sz = new Float32Array(TRAIL_COUNT);
    const alpha = new Float32Array(TRAIL_COUNT);
    for (let i = 0; i < TRAIL_COUNT; i++) {
      pos[i * 3 + 1] = -100;
      sz[i] = 5;
      alpha[i] = 0;
    }
    return { pos, col, sz, alpha };
  }, []);

  const trailMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        },
        vertexShader: `
          attribute float aSize;
          attribute float aAlpha;
          attribute vec3 aColor;
          varying vec3 vColor;
          varying float vAlpha;
          uniform float uPixelRatio;
          void main() {
            vColor = aColor;
            vAlpha = aAlpha;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * uPixelRatio * (11.0 / max(-mvPosition.z, 1.5));
            gl_PointSize = clamp(gl_PointSize, 0.0, 22.0);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            if (vAlpha <= 0.01) discard;
            vec2 uv = gl_PointCoord - vec2(0.5);
            float d = length(uv);
            if (d > 0.5) discard;
            // Subtle 4-point star sparkle + soft core
            float core = pow(1.0 - smoothstep(0.0, 0.5, d), 2.0);
            float crossSpark = exp(-abs(uv.x) * 14.0) * exp(-abs(uv.y) * 4.5)
                             + exp(-abs(uv.y) * 14.0) * exp(-abs(uv.x) * 4.5);
            float glow = clamp(core + crossSpark * 0.45, 0.0, 1.0);
            gl_FragColor = vec4(vColor, glow * vAlpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  // Geometries & shared PBR materials
  const mTexture = useMessioraMTexture();
  const mPlaneGeo = useMemo(() => new THREE.PlaneGeometry(M_ASPECT, 1), []);
  const sleighGeos = useMemo(() => createSleighGeometries(), []);
  const { hullGeo, rimGeo, runnerGeo, hatGeo, reinRight, reinLeft } = sleighGeos;

  const mMaterials = useMemo(() => {
    if (!mTexture) return null;
    const face = new THREE.MeshStandardMaterial({
      map: mTexture,
      emissiveMap: mTexture,
      emissive: '#38bdf8',
      emissiveIntensity: 0.42,
      metalness: 0.25,
      roughness: 0.22,
      transparent: true,
      alphaTest: 0.12,
      side: THREE.DoubleSide,
    });
    const edge = new THREE.MeshStandardMaterial({
      map: mTexture,
      color: '#38bdf8',
      emissive: '#0284c7',
      emissiveIntensity: 0.6,
      metalness: 0.6,
      roughness: 0.2,
      transparent: true,
      alphaTest: 0.22,
      side: THREE.DoubleSide,
    });
    return { face, edge };
  }, [mTexture]);

  useEffect(() => {
    return () => {
      if (mMaterials) {
        mMaterials.face.dispose();
        mMaterials.edge.dispose();
      }
    };
  }, [mMaterials]);

  const materials = useMemo(
    () => ({
      sleighRed: new THREE.MeshStandardMaterial({
        color: '#c81e1e',
        metalness: 0.36,
        roughness: 0.24,
      }),
      gold: new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        emissive: '#78350f',
        emissiveIntensity: 0.18,
        metalness: 0.86,
        roughness: 0.2,
      }),
      suitRed: new THREE.MeshStandardMaterial({
        color: '#dc2626',
        roughness: 0.72,
        metalness: 0.05,
      }),
      furWhite: new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        roughness: 0.88,
        metalness: 0.02,
      }),
      skin: new THREE.MeshStandardMaterial({
        color: '#fdba74',
        roughness: 0.55,
        metalness: 0.02,
      }),
      cheek: new THREE.MeshStandardMaterial({
        color: '#fb7185',
        roughness: 0.6,
      }),
      nose: new THREE.MeshStandardMaterial({
        color: '#ef4444',
        roughness: 0.35,
      }),
      eye: new THREE.MeshStandardMaterial({
        color: '#0f172a',
        roughness: 0.12,
        metalness: 0.2,
      }),
      belt: new THREE.MeshStandardMaterial({
        color: '#171717',
        roughness: 0.4,
        metalness: 0.25,
      }),
      sackGreen: new THREE.MeshStandardMaterial({
        color: '#15803d',
        roughness: 0.78,
        metalness: 0.05,
      }),
      giftBlue: new THREE.MeshStandardMaterial({
        color: '#0284c7',
        roughness: 0.3,
        metalness: 0.35,
      }),
      lanternGlow: new THREE.MeshStandardMaterial({
        color: '#fef08a',
        emissive: '#facc15',
        emissiveIntensity: 2.0,
        roughness: 0.2,
      }),
      // Reindeer & harness materials
      deerBrown: new THREE.MeshStandardMaterial({
        color: '#854422',
        roughness: 0.68,
        metalness: 0.06,
      }),
      deerCream: new THREE.MeshStandardMaterial({
        color: '#f5e6d3',
        roughness: 0.82,
        metalness: 0.02,
      }),
      deerMuzzle: new THREE.MeshStandardMaterial({
        color: '#a1623d',
        roughness: 0.65,
      }),
      hoof: new THREE.MeshStandardMaterial({
        color: '#1c1917',
        roughness: 0.28,
        metalness: 0.25,
      }),
      harnessRed: new THREE.MeshStandardMaterial({
        color: '#991b1b',
        roughness: 0.38,
        metalness: 0.22,
      }),
      antlerGold: new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#d97706',
        emissiveIntensity: 0.42,
        metalness: 0.82,
        roughness: 0.22,
      }),
      rudolphNose: new THREE.MeshStandardMaterial({
        color: '#ef4444',
        emissive: '#dc2626',
        emissiveIntensity: 1.35,
        roughness: 0.2,
      }),
      reinLeather: new THREE.MeshStandardMaterial({
        color: '#451a03',
        roughness: 0.45,
        metalness: 0.2,
      }),
    }),
    []
  );

  // Flight & throw animation state
  const flightState = useRef({
    prevPos: new THREE.Vector3(0, 0, 0),
    initialized: false,
    currentYaw: 0,
    currentPitch: 0,
    currentRoll: 0,
    throwTimer: 1.1, // first throw happens soon after load
    throwAnim: -1, // -1 = idle, 0..1 = active throw cycle
    releasedInCycle: false,
    trailEmitAccum: 0,
  });

  // Reusable scratch vectors (zero GC pressure in useFrame)
  const tmpHandWorld = useMemo(() => new THREE.Vector3(), []);
  const tmpVelocity = useMemo(() => new THREE.Vector3(), []);
  const tmpForward = useMemo(() => new THREE.Vector3(), []);
  const tmpTailOffset = useMemo(() => new THREE.Vector3(), []);
  const tmpEmitPos = useMemo(() => new THREE.Vector3(), []);
  const tmpEmitVel = useMemo(() => new THREE.Vector3(), []);
  const tmpUpAxis = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const tmpColorCyan = useMemo(() => new THREE.Color('#38bdf8'), []);
  const tmpColorGold = useMemo(() => new THREE.Color('#fde047'), []);
  const tmpColorWhite = useMemo(() => new THREE.Color('#e0f2fe'), []);

  const spawnSparkle = (origin, vel, color, size, life) => {
    const p = trailPool.current[trailCursor.current];
    trailCursor.current = (trailCursor.current + 1) % TRAIL_COUNT;
    p.active = true;
    p.age = 0;
    p.life = life;
    p.pos.copy(origin);
    p.vel.copy(vel);
    p.size = size;
    p.color.copy(color);
  };

  const spawnLogoCluster = (origin, forwardDir, scaleFactor) => {
    const count =
      CLUSTER_MIN + Math.floor(Math.random() * (CLUSTER_MAX - CLUSTER_MIN + 1));

    for (let i = 0; i < count; i++) {
      const item = logoPool.current[logoCursor.current];
      logoCursor.current = (logoCursor.current + 1) % LOGO_POOL_SIZE;

      // Fan out like a joyful bouquet / cluster ("logo pokurak")
      const spreadAngle = ((i / (count - 1)) - 0.5) * 1.15 + (Math.random() - 0.5) * 0.25;
      const speed = 2.6 + Math.random() * 2.2;
      const upward = 2.6 + Math.random() * 2.3;

      const cosA = Math.cos(spreadAngle);
      const sinA = Math.sin(spreadAngle);
      const dirX = forwardDir.x * cosA - forwardDir.z * sinA;
      const dirZ = forwardDir.x * sinA + forwardDir.z * cosA;

      item.active = true;
      item.age = 0;
      item.life = 2.2 + Math.random() * 0.75;
      item.pos.set(
        origin.x + (Math.random() - 0.5) * 0.22,
        origin.y + (Math.random() - 0.5) * 0.18,
        origin.z + (Math.random() - 0.5) * 0.22
      );
      item.vel.set(
        dirX * speed + (Math.random() - 0.5) * 1.4,
        upward,
        dirZ * speed * 0.65 + (Math.random() - 0.35) * 1.6
      );
      item.rot.set(
        (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 1.2,
        (Math.random() - 0.5) * 0.5
      );
      item.rotVel.set(
        (Math.random() - 0.5) * 2.6,
        (Math.random() > 0.5 ? 1 : -1) * (2.8 + Math.random() * 2.6),
        (Math.random() - 0.5) * 2.2
      );
      item.baseScale = (0.52 + Math.random() * 0.24) * scaleFactor;
    }

    // Sparkle burst right at Santa's hand when the cluster launches
    for (let s = 0; s < 10; s++) {
      tmpEmitVel.set(
        (Math.random() - 0.5) * 3.8 + forwardDir.x * 1.4,
        1.2 + Math.random() * 2.8,
        (Math.random() - 0.5) * 2.6
      );
      const col = s % 3 === 0 ? tmpColorGold : s % 3 === 1 ? tmpColorCyan : tmpColorWhite;
      spawnSparkle(origin, tmpEmitVel, col, 7 + Math.random() * 6, 0.55 + Math.random() * 0.4);
    }
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const fs = flightState.current;

    const isSmallPhone = viewport.width < 5.5;
    const isMobile = viewport.width < 7.8;
    const isTablet = viewport.width >= 7.8 && viewport.width < 11.5;
    const santaScale = isSmallPhone ? 0.36 : isMobile ? 0.44 : isTablet ? 0.56 : 0.68;

    /* 1. Smooth 3D figure-8 / sweeping orbital flight around the screen */
    const boundX = isSmallPhone
      ? viewport.width * 0.28
      : isMobile
        ? viewport.width * 0.32
        : Math.max(2.2, viewport.width * 0.36);
    const boundY = Math.max(1.4, viewport.height * 0.32);

    const targetX =
      Math.sin(t * 0.42) * boundX * 0.86 + Math.cos(t * 0.84) * boundX * 0.14;
    const targetY =
      Math.sin(t * 0.68 + 0.7) * boundY * 0.76 +
      Math.cos(t * 0.29) * boundY * 0.22 +
      0.15;
    const targetZ = Math.cos(t * 0.42) * 1.35 + Math.sin(t * 0.9) * 0.45;

    if (!fs.initialized) {
      fs.prevPos.set(targetX, targetY, targetZ);
      fs.initialized = true;
    }

    tmpVelocity.set(
      (targetX - fs.prevPos.x) / Math.max(dt, 0.001),
      (targetY - fs.prevPos.y) / Math.max(dt, 0.001),
      (targetZ - fs.prevPos.z) / Math.max(dt, 0.001)
    );
    fs.prevPos.set(targetX, targetY, targetZ);

    // Smooth 3D heading (yaw), climb/dive pitch, and natural banking roll
    const horizSpeed = Math.hypot(tmpVelocity.x, tmpVelocity.z);
    if (horizSpeed > 0.05) {
      // Model faces +X in local space, so atan2(-vz, vx) aligns +X with velocity
      const desiredYaw = Math.atan2(-tmpVelocity.z, tmpVelocity.x);
      let yawDiff = desiredYaw - fs.currentYaw;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      fs.currentYaw += yawDiff * Math.min(1, dt * 4.5);

      // Bank into turns naturally
      const targetRoll = THREE.MathUtils.clamp(-yawDiff * 0.75, -0.45, 0.45);
      fs.currentRoll += (targetRoll - fs.currentRoll) * Math.min(1, dt * 5.0);
    }

    const desiredPitch = THREE.MathUtils.clamp(tmpVelocity.y * 0.085, -0.28, 0.28);
    fs.currentPitch += (desiredPitch - fs.currentPitch) * Math.min(1, dt * 4.5);

    if (sleighRootRef.current) {
      const gentleBob = Math.sin(t * 3.1) * 0.06;
      sleighRootRef.current.position.set(targetX, targetY + gentleBob, targetZ);
      sleighRootRef.current.rotation.set(
        fs.currentRoll * 0.55,
        fs.currentYaw,
        fs.currentPitch
      );
      sleighRootRef.current.scale.setScalar(santaScale);
    }

    /* 2. Expressive 2-Joint Santa Throwing Animation & Cluster Launch */
    fs.throwTimer -= dt;
    if (fs.throwTimer <= 0 && fs.throwAnim < 0) {
      fs.throwAnim = 0;
      fs.releasedInCycle = false;
      fs.throwTimer = THROW_INTERVAL + (Math.random() - 0.5) * 0.5;
    }

    // Idle cheerful pose (slightly bent elbow, gentle festive wave)
    let shoulderZ = 0.22 + Math.sin(t * 2.6) * 0.14;
    let shoulderX = 0.12 + Math.cos(t * 2.0) * 0.06;
    let shoulderY = 0.06;
    let elbowZ = 0.62 + Math.sin(t * 2.6 - 0.5) * 0.12;
    let torsoZ = Math.sin(t * 2.4) * 0.04;
    let torsoY = 0;
    let showHeldLogo = false;

    if (fs.throwAnim >= 0) {
      fs.throwAnim += dt / 0.92; // 0.92s graceful, clearly readable reach -> toss -> follow-through
      const p = fs.throwAnim;

      if (p < 0.32) {
        // Phase 1: Reach back toward gift sack & scoop up glowing Messiora "M" logos
        const k = p / 0.32;
        const ease = k * k * (3 - 2 * k);
        shoulderZ = THREE.MathUtils.lerp(0.22, -1.05, ease);
        shoulderX = THREE.MathUtils.lerp(0.12, -0.28, ease);
        shoulderY = THREE.MathUtils.lerp(0.06, -0.34, ease);
        elbowZ = THREE.MathUtils.lerp(0.62, 1.25, ease);
        torsoZ = THREE.MathUtils.lerp(0, 0.16, ease);
        torsoY = THREE.MathUtils.lerp(0, -0.22, ease);
        showHeldLogo = p >= 0.2;
      } else if (p < 0.66) {
        // Phase 2: Whip shoulder forward + snap elbow open to fling the logo cluster!
        const k = (p - 0.32) / 0.34;
        const ease = 1 - Math.pow(1 - k, 3);
        shoulderZ = THREE.MathUtils.lerp(-1.05, 1.18, ease);
        shoulderX = THREE.MathUtils.lerp(-0.28, 0.36, ease);
        shoulderY = THREE.MathUtils.lerp(-0.34, 0.34, ease);
        elbowZ = THREE.MathUtils.lerp(1.25, 0.14, ease);
        torsoZ = THREE.MathUtils.lerp(0.16, -0.18, ease);
        torsoY = THREE.MathUtils.lerp(-0.22, 0.22, ease);
        showHeldLogo = !fs.releasedInCycle;

        if (!fs.releasedInCycle && p >= 0.48 && handAnchorRef.current) {
          fs.releasedInCycle = true;
          showHeldLogo = false;
          handAnchorRef.current.getWorldPosition(tmpHandWorld);
          tmpForward.set(Math.cos(fs.currentYaw), 0.18, -Math.sin(fs.currentYaw)).normalize();
          spawnLogoCluster(tmpHandWorld, tmpForward, santaScale);
        }
      } else if (p < 1.0) {
        // Phase 3: Graceful follow-through & settle back to cheerful wave
        const k = (p - 0.66) / 0.34;
        const ease = k * k * (3 - 2 * k);
        shoulderZ = THREE.MathUtils.lerp(1.18, 0.22, ease);
        shoulderX = THREE.MathUtils.lerp(0.36, 0.12, ease);
        shoulderY = THREE.MathUtils.lerp(0.34, 0.06, ease);
        elbowZ = THREE.MathUtils.lerp(0.14, 0.62, ease);
        torsoZ = THREE.MathUtils.lerp(-0.18, 0, ease);
        torsoY = THREE.MathUtils.lerp(0.22, 0, ease);
      } else {
        fs.throwAnim = -1;
      }
    }

    if (throwingArmRef.current) {
      throwingArmRef.current.rotation.set(shoulderX, shoulderY, shoulderZ);
    }
    if (throwingElbowRef.current) {
      throwingElbowRef.current.rotation.z = elbowZ;
    }
    if (heldLogoRef.current) {
      heldLogoRef.current.visible = showHeldLogo;
      if (showHeldLogo) {
        heldLogoRef.current.rotation.y = t * 5.0;
      }
    }
    if (santaTorsoRef.current) {
      santaTorsoRef.current.rotation.z = torsoZ;
      santaTorsoRef.current.rotation.y = torsoY;
    }
    if (hatPomRef.current) {
      hatPomRef.current.position.y = 0.13 + Math.sin(t * 7.0) * 0.025;
      hatPomRef.current.position.z = Math.cos(t * 5.2) * 0.02;
    }

    /* 3. Emit rich golden stardust comet trail behind the sleigh & reindeer */
    fs.trailEmitAccum += dt;
    if (fs.trailEmitAccum > 0.042 && sleighRootRef.current) {
      fs.trailEmitAccum = 0;
      tmpTailOffset.set(
        (-0.95 + Math.random() * 0.5) * santaScale,
        (-0.55 + Math.random() * 0.25) * santaScale,
        (Math.random() - 0.5) * 0.65 * santaScale
      );
      tmpTailOffset.applyAxisAngle(tmpUpAxis, fs.currentYaw);
      tmpEmitPos.copy(sleighRootRef.current.position).add(tmpTailOffset);
      tmpEmitVel.set(
        (Math.random() - 0.5) * 0.55,
        -0.35 + (Math.random() - 0.5) * 0.4,
        (Math.random() - 0.5) * 0.45
      );
      const col = Math.random() > 0.22 ? tmpColorGold : tmpColorWhite;
      spawnSparkle(tmpEmitPos, tmpEmitVel, col, 6.5 + Math.random() * 7.5, 0.85 + Math.random() * 0.55);
    }

    /* 4. Update all active 3D Messiora "M" logos */
    const gravity = -5.4;
    for (let i = 0; i < LOGO_POOL_SIZE; i++) {
      const item = logoPool.current[i];
      const meshGroup = logoGroupRefs.current[i];
      if (!meshGroup) continue;

      if (!item.active) {
        meshGroup.visible = false;
        continue;
      }

      item.age += dt;
      if (item.age >= item.life) {
        item.active = false;
        meshGroup.visible = false;
        continue;
      }

      item.vel.y += gravity * dt;
      // Gentle air drag
      item.vel.x *= 1 - dt * 0.35;
      item.vel.z *= 1 - dt * 0.35;

      item.pos.addScaledVector(item.vel, dt);
      item.rot.x += item.rotVel.x * dt;
      item.rot.y += item.rotVel.y * dt;
      item.rot.z += item.rotVel.z * dt;

      const lifeT = item.age / item.life;
      // Pop-in scale then smooth shrink-out at end
      const popIn = Math.min(1, item.age / 0.16);
      const fadeOut = lifeT > 0.72 ? Math.max(0, 1 - (lifeT - 0.72) / 0.28) : 1;
      const s = item.baseScale * (0.25 + 0.75 * popIn) * fadeOut;

      meshGroup.visible = true;
      meshGroup.position.copy(item.pos);
      meshGroup.rotation.copy(item.rot);
      meshGroup.scale.setScalar(s);
    }

    /* 5. Update stardust trail & sparkle buffer */
    if (trailPointsRef.current) {
      const geo = trailPointsRef.current.geometry;
      const pArr = geo.attributes.position.array;
      const cArr = geo.attributes.aColor.array;
      const sArr = geo.attributes.aSize.array;
      const aArr = geo.attributes.aAlpha.array;

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const p = trailPool.current[i];
        const i3 = i * 3;
        if (!p.active) {
          aArr[i] = 0;
          continue;
        }
        p.age += dt;
        if (p.age >= p.life) {
          p.active = false;
          aArr[i] = 0;
          continue;
        }
        p.vel.y -= 1.2 * dt;
        p.pos.addScaledVector(p.vel, dt);
        const k = 1 - p.age / p.life;

        pArr[i3] = p.pos.x;
        pArr[i3 + 1] = p.pos.y;
        pArr[i3 + 2] = p.pos.z;
        cArr[i3] = p.color.r;
        cArr[i3 + 1] = p.color.g;
        cArr[i3 + 2] = p.color.b;
        sArr[i] = p.size * (0.5 + 0.5 * k);
        aArr[i] = k * k * 0.95;
      }

      geo.attributes.position.needsUpdate = true;
      geo.attributes.aColor.needsUpdate = true;
      geo.attributes.aSize.needsUpdate = true;
      geo.attributes.aAlpha.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Studio + Festive 3D Lighting */}
      <hemisphereLight args={['#bae6fd', '#1e293b', 0.9]} />
      <directionalLight position={[6, 8, 9]} intensity={2.2} color="#fff7ed" />
      <directionalLight position={[-7, 4, -5]} intensity={1.7} color="#38bdf8" />
      <directionalLight position={[0, -5, 4]} intensity={0.65} color="#fde68a" />

      {/* 3D Snowfall */}
      <Snowfall3D />

      {/* 3D Flying Santa, Ornate Sleigh & Galloping Reindeer (local +X is forward) */}
      <group ref={sleighRootRef}>
        {/* Sleigh Body */}
        <mesh geometry={hullGeo} material={materials.sleighRed} />

        {/* Ornate Golden Top Rim Trim (left & right) */}
        <mesh geometry={rimGeo} material={materials.gold} position={[0, 0, 0.41]} />
        <mesh geometry={rimGeo} material={materials.gold} position={[0, 0, -0.41]} />

        {/* Gold Sleigh Runners (left & right) */}
        <mesh geometry={runnerGeo} material={materials.gold} position={[0, 0, 0.38]} />
        <mesh geometry={runnerGeo} material={materials.gold} position={[0, 0, -0.38]} />

        {/* Runner Struts */}
        {[-0.48, 0.45].map((x) =>
          [-0.38, 0.38].map((z) => (
            <mesh
              key={`strut-${x}-${z}`}
              position={[x, -0.54, z]}
              rotation={[0, 0, x < 0 ? 0.14 : -0.14]}
              material={materials.gold}
            >
              <cylinderGeometry args={[0.028, 0.028, 0.34, 8]} />
            </mesh>
          ))
        )}

        {/* Shiny Golden Christmas Baubles tucked behind backrest */}
        {[
          [-0.62, 0.46, -0.18, 0.11],
          [-0.54, 0.5, 0.04, 0.125],
          [-0.64, 0.45, 0.22, 0.105],
          [-0.44, 0.42, -0.22, 0.095],
        ].map(([bx, by, bz, br], idx) => (
          <mesh key={`bauble-${idx}`} position={[bx, by, bz]} material={materials.gold}>
            <sphereGeometry args={[br, 14, 14]} />
          </mesh>
        ))}

        {/* Curved Reins from Santa's hand to the Reindeer */}
        <mesh geometry={reinRight} material={materials.reinLeather} />
        <mesh geometry={reinLeft} material={materials.reinLeather} />

        {/* Two Galloping 3D Reindeer pulling the sleigh */}
        <Reindeer3D
          position={[2.02, -0.08, 0.34]}
          phase={0}
          isRudolph
          geometries={sleighGeos}
          materials={materials}
        />
        <Reindeer3D
          position={[1.82, -0.02, -0.34]}
          phase={1.15}
          isRudolph={false}
          geometries={sleighGeos}
          materials={materials}
        />

        {/* Front Golden Lantern */}
        <group position={[0.98, 0.16, 0]}>
          <mesh material={materials.gold} position={[0, 0.1, 0]}>
            <coneGeometry args={[0.08, 0.07, 8]} />
          </mesh>
          <mesh material={materials.lanternGlow}>
            <sphereGeometry args={[0.075, 10, 10]} />
          </mesh>
        </group>

        {/* Plump 3D Gift Sack behind Santa */}
        <group position={[-0.46, 0.18, 0]}>
          <mesh material={materials.sackGreen} scale={[1.05, 0.95, 1.0]}>
            <sphereGeometry args={[0.34, 18, 16]} />
          </mesh>
          {/* Sack tied neck */}
          <mesh position={[0, 0.31, 0]} material={materials.gold}>
            <torusGeometry args={[0.1, 0.032, 8, 16]} />
          </mesh>
          <mesh position={[0, 0.39, 0]} material={materials.sackGreen}>
            <coneGeometry args={[0.15, 0.16, 10]} />
          </mesh>
          {/* Peeking blue gift box */}
          <group position={[-0.14, 0.25, 0.18]} rotation={[0.2, 0.4, 0.25]}>
            <mesh material={materials.giftBlue}>
              <boxGeometry args={[0.2, 0.2, 0.2]} />
            </mesh>
            <mesh material={materials.gold}>
              <boxGeometry args={[0.21, 0.04, 0.21]} />
            </mesh>
          </group>
        </group>

        {/* 3D Santa Character (pivots at hips for natural throw lean) */}
        <group ref={santaTorsoRef} position={[0.18, 0.04, 0]}>
          {/* Plump Red Coat Torso */}
          <mesh position={[0, 0.24, 0]} scale={[1.0, 1.06, 0.96]} material={materials.suitRed}>
            <sphereGeometry args={[0.31, 20, 18]} />
          </mesh>

          {/* Fluffy White Coat Collar & Center Trim */}
          <mesh position={[0, 0.49, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.furWhite}>
            <torusGeometry args={[0.2, 0.06, 10, 18]} />
          </mesh>
          <mesh position={[0.26, 0.23, 0]} material={materials.furWhite}>
            <capsuleGeometry args={[0.048, 0.32, 6, 10]} />
          </mesh>

          {/* Black Belt & Shiny Gold Buckle */}
          <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.belt}>
            <torusGeometry args={[0.285, 0.045, 10, 22]} />
          </mesh>
          <mesh position={[0.31, 0.16, 0]} material={materials.gold}>
            <boxGeometry args={[0.055, 0.11, 0.13]} />
          </mesh>

          {/* Left Arm (holding the reindeer reins with white glove) */}
          <group position={[0.08, 0.36, -0.26]} rotation={[0.3, 0.2, -0.55]}>
            <mesh position={[0.14, -0.05, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.suitRed}>
              <capsuleGeometry args={[0.072, 0.22, 6, 10]} />
            </mesh>
            <mesh position={[0.27, -0.05, 0]} material={materials.furWhite}>
              <sphereGeometry args={[0.075, 10, 10]} />
            </mesh>
            <mesh position={[0.34, -0.05, 0]} material={materials.furWhite}>
              <sphereGeometry args={[0.07, 10, 10]} />
            </mesh>
          </group>

          {/* Right 2-Joint Articulated Throwing Arm (Shoulder -> Elbow -> Fur Cuff -> Gloved Hand) */}
          <group ref={throwingArmRef} position={[0.04, 0.4, 0.26]}>
            {/* Rounded Shoulder Cap */}
            <mesh material={materials.suitRed}>
              <sphereGeometry args={[0.095, 10, 10]} />
            </mesh>
            {/* Upper Arm */}
            <mesh position={[0.1, 0.0, 0.02]} rotation={[0, 0, Math.PI / 2]} material={materials.suitRed}>
              <capsuleGeometry args={[0.074, 0.14, 6, 10]} />
            </mesh>

            {/* Elbow Joint -> Forearm + Cuff + Sculpted White Glove */}
            <group ref={throwingElbowRef} position={[0.2, 0.0, 0.04]}>
              {/* Smooth Elbow Joint */}
              <mesh material={materials.suitRed}>
                <sphereGeometry args={[0.072, 10, 10]} />
              </mesh>
              {/* Forearm */}
              <mesh position={[0.11, 0.0, 0.01]} rotation={[0, 0, Math.PI / 2]} material={materials.suitRed}>
                <capsuleGeometry args={[0.066, 0.15, 6, 10]} />
              </mesh>
              {/* Fluffy White Fur Cuff Ring */}
              <mesh position={[0.21, 0.0, 0.015]} rotation={[0, Math.PI / 2, 0]} material={materials.furWhite}>
                <torusGeometry args={[0.068, 0.036, 8, 14]} />
              </mesh>
              {/* Sculpted White Festive Glove (Palm + Thumb) */}
              <group position={[0.285, 0.0, 0.015]}>
                <mesh scale={[1.15, 0.88, 0.78]} material={materials.furWhite}>
                  <sphereGeometry args={[0.072, 10, 10]} />
                </mesh>
                {/* Thumb */}
                <mesh position={[0.02, 0.055, -0.025]} rotation={[0, 0, -0.55]} material={materials.furWhite}>
                  <capsuleGeometry args={[0.024, 0.045, 5, 8]} />
                </mesh>
                {/* Glowing Messiora "M" visibly held in Santa's hand during wind-up */}
                {mMaterials && (
                  <group ref={heldLogoRef} position={[0.09, 0.05, 0]} scale={0.28} visible={false}>
                    <mesh geometry={mPlaneGeo} material={mMaterials.face} />
                  </group>
                )}
              </group>
              {/* Exact release anchor at the open gloved hand */}
              <group ref={handAnchorRef} position={[0.36, 0.03, 0.015]} />
            </group>
          </group>

          {/* Santa 3D Head */}
          <group position={[0.02, 0.67, 0]}>
            <mesh material={materials.skin}>
              <sphereGeometry args={[0.21, 20, 18]} />
            </mesh>

            {/* Glossy Eyes + Catchlights */}
            {[-0.075, 0.075].map((zOff) => (
              <group key={`eye-${zOff}`} position={[0.175, 0.04, zOff]}>
                <mesh material={materials.eye}>
                  <sphereGeometry args={[0.028, 10, 10]} />
                </mesh>
                <mesh position={[0.02, 0.012, 0.008]} material={materials.furWhite}>
                  <sphereGeometry args={[0.009, 6, 6]} />
                </mesh>
              </group>
            ))}

            {/* Rosy Cheeks */}
            <mesh position={[0.16, -0.025, 0.115]} material={materials.cheek}>
              <sphereGeometry args={[0.036, 10, 10]} />
            </mesh>
            <mesh position={[0.16, -0.025, -0.115]} material={materials.cheek}>
              <sphereGeometry args={[0.036, 10, 10]} />
            </mesh>

            {/* Cheerful Glossy Nose */}
            <mesh position={[0.21, -0.005, 0]} material={materials.nose}>
              <sphereGeometry args={[0.044, 12, 12]} />
            </mesh>

            {/* Sculptural Fluffy 3D Beard (layered soft puffs) */}
            <mesh position={[0.14, -0.14, 0]} scale={[0.9, 1.15, 1.05]} material={materials.furWhite}>
              <sphereGeometry args={[0.145, 14, 14]} />
            </mesh>
            <mesh position={[0.11, -0.09, 0.11]} material={materials.furWhite}>
              <sphereGeometry args={[0.095, 12, 12]} />
            </mesh>
            <mesh position={[0.11, -0.09, -0.11]} material={materials.furWhite}>
              <sphereGeometry args={[0.095, 12, 12]} />
            </mesh>
            <mesh position={[0.15, -0.24, 0]} material={materials.furWhite}>
              <sphereGeometry args={[0.085, 12, 12]} />
            </mesh>

            {/* Fluffy 3D Mustache */}
            <mesh position={[0.2, -0.055, 0.062]} rotation={[0.3, 0, -0.25]} scale={[0.7, 0.65, 1.25]} material={materials.furWhite}>
              <sphereGeometry args={[0.058, 10, 10]} />
            </mesh>
            <mesh position={[0.2, -0.055, -0.062]} rotation={[-0.3, 0, -0.25]} scale={[0.7, 0.65, 1.25]} material={materials.furWhite}>
              <sphereGeometry args={[0.058, 10, 10]} />
            </mesh>

            {/* 3D Santa Hat */}
            <group position={[-0.01, 0.13, 0]} rotation={[0, 0, -0.08]}>
              {/* White fur brim */}
              <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.furWhite}>
                <torusGeometry args={[0.195, 0.052, 10, 20]} />
              </mesh>
              {/* Curved red drooping hat */}
              <mesh geometry={hatGeo} material={materials.suitRed} />
              {/* Bouncy Pom-Pom */}
              <mesh ref={hatPomRef} position={[-0.41, 0.13, 0]} material={materials.furWhite}>
                <sphereGeometry args={[0.072, 12, 12]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* Pre-allocated Pool of Exact 3D-Layered Messiora "M" Emblems (lightweight 2-layer draw) */}
      {mMaterials &&
        Array.from({ length: LOGO_POOL_SIZE }).map((_, idx) => (
          <group
            key={idx}
            ref={(el) => {
              logoGroupRefs.current[idx] = el;
            }}
            visible={false}
          >
            <mesh geometry={mPlaneGeo} material={mMaterials.face} position={[0, 0, 0.025]} />
            <mesh geometry={mPlaneGeo} material={mMaterials.edge} position={[0, 0, -0.025]} />
          </group>
        ))}

      {/* Magic Stardust Trail & Throw Burst Sparkles */}
      <points ref={trailPointsRef} material={trailMaterial}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={TRAIL_COUNT} array={trailBuffers.pos} itemSize={3} />
          <bufferAttribute attach="attributes-aColor" count={TRAIL_COUNT} array={trailBuffers.col} itemSize={3} />
          <bufferAttribute attach="attributes-aSize" count={TRAIL_COUNT} array={trailBuffers.sz} itemSize={1} />
          <bufferAttribute attach="attributes-aAlpha" count={TRAIL_COUNT} array={trailBuffers.alpha} itemSize={1} />
        </bufferGeometry>
      </points>
    </>
  );
}

const ChristmasSantaOverlay = () => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (reducedMotion) return null;

  return (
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
        <SantaScene />
      </Canvas>
    </div>
  );
};

export default ChristmasSantaOverlay;
