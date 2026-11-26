import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function MovingGrid() {
  const gridRef = useRef();

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 1.0) % 2;
    }
  });

  return (
    <group position={[0, -2.8, 0]}>
      {/* 3D Perspective Net Grid Floor matching screenshot */}
      <gridHelper
        ref={gridRef}
        args={[80, 50, '#f8fafc', '#38bdf8']}
        position={[0, 0, 0]}
      />

      {/* Horizon glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -20]}>
        <planeGeometry args={[120, 50]} />
        <meshBasicMaterial
          color="#0284c7"
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export default function CyberGridNet() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <Canvas
        camera={{ position: [0, 1.2, 9], fov: 65 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} />
        <MovingGrid />
      </Canvas>

      {/* Gradient mask so the grid fades smoothly into the background at the top/horizon */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, #05070b 25%, rgba(5,7,11,0.6) 55%, transparent 80%, rgba(5,7,11,0.85) 100%)'
        }}
      />
    </div>
  );
}
