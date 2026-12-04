import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Animated floating orb
function AnimatedOrb({ position, color, speed, distort, scale }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.5}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={scale} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.3}
        />
      </Sphere>
    </Float>
  );
}

// Particle field
function ParticleField({ count = 2000 }) {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#38bdf8"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Rotating torus knot
function TorusKnot({ position }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <meshStandardMaterial
          color="#0ea5e9"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.15}
          wireframe
        />
      </mesh>
    </Float>
  );
}

// Grid floor
function GridFloor() {
  return (
    <gridHelper
      args={[40, 40, '#1e3a5f', '#0f2235']}
      position={[0, -6, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} color="#38bdf8" intensity={2} />
      <pointLight position={[-10, -10, -10]} color="#6366f1" intensity={1} />
      <spotLight position={[0, 10, 5]} color="#0ea5e9" intensity={3} angle={0.4} penumbra={0.5} />

      <Suspense fallback={null}>
        <Stars radius={80} depth={50} count={3000} factor={4} saturation={0.5} fade speed={0.5} />

        <AnimatedOrb position={[-5, 2, -5]} color="#38bdf8" speed={1.2} distort={0.5} scale={2.5} />
        <AnimatedOrb position={[6, -2, -8]} color="#6366f1" speed={0.8} distort={0.4} scale={3} />
        <AnimatedOrb position={[0, 4, -12]} color="#0ea5e9" speed={1.5} distort={0.6} scale={4} />

        <TorusKnot position={[7, 1, -6]} />
        <TorusKnot position={[-7, -1, -4]} />

        <ParticleField count={1500} />
        <GridFloor />
      </Suspense>
    </Canvas>
  );
}
