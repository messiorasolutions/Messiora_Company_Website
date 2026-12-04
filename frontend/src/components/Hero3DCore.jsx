import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function NeuralCore() {
  const groupRef = useRef();
  const innerRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  const nodes = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const phi = Math.acos(-1 + (2 * i) / 18);
      const theta = Math.sqrt(18 * Math.PI) * phi;
      const r = 2.45;
      pts.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Smooth mouse-reactive tilt
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.28;
      const targetY = state.pointer.x * 0.35 + t * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3);
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.25;
      innerRef.current.rotation.z += delta * 0.15;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.28;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.8}>
      <group ref={groupRef}>
        {/* Inner liquid-metal core */}
        <mesh ref={innerRef} scale={1.35}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#0c4a6e"
            emissive="#0284c7"
            emissiveIntensity={0.45}
            metalness={0.92}
            roughness={0.12}
            distort={0.28}
            speed={2.2}
          />
        </mesh>

        {/* Precision geodesic wireframe shell */}
        <mesh scale={1.95}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.9}
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
          <torusGeometry args={[2.65, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#818cf8"
            emissive="#6366f1"
            emissiveIntensity={0.8}
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Orbital Ring 3 */}
        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -0.4, 0]}>
          <torusGeometry args={[2.95, 0.008, 16, 120]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.6}
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Data Nodes */}
        {nodes.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#38bdf8' : '#818cf8'}
              emissive={i % 2 === 0 ? '#38bdf8' : '#818cf8'}
              emissiveIntensity={1.5}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function Hero3DCore() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 6, 6]} color="#38bdf8" intensity={4} />
      <pointLight position={[-6, -4, 4]} color="#6366f1" intensity={2.5} />
      <directionalLight position={[0, 8, 5]} color="#e0f2fe" intensity={1.2} />

      <Suspense fallback={null}>
        <NeuralCore />
        <Sparkles count={70} scale={8} size={1.6} speed={0.3} opacity={0.45} color="#38bdf8" />
      </Suspense>
    </Canvas>
  );
}
