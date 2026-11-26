import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function RotatingBox({ color = '#38bdf8', distort = 0.3, speed = 1 }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.4;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.6;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <RoundedBox ref={meshRef} args={[2.5, 2.5, 2.5]} radius={0.3} smoothness={6}>
        <MeshDistortMaterial
          color={color}
          metalness={0.9}
          roughness={0.05}
          distort={distort}
          speed={2}
          transparent
          opacity={0.9}
          envMapIntensity={1}
        />
      </RoundedBox>
    </Float>
  );
}

function WireBox({ color = '#0ea5e9' }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = -state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });
  return (
    <mesh ref={meshRef} scale={1.5}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshStandardMaterial color={color} wireframe transparent opacity={0.3} />
    </mesh>
  );
}

export default function FloatingCube({ color = '#38bdf8', size = '300px' }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ width: size, height: size }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} color="#38bdf8" intensity={3} />
      <pointLight position={[-5, -5, -5]} color="#6366f1" intensity={2} />
      <RotatingBox color={color} />
      <WireBox color={color} />
    </Canvas>
  );
}
