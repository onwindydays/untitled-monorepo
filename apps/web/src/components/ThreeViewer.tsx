// apps/web/src/components/ThreeViewer.tsx
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

function Frame() {
  return (
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,0,0]}>
      <boxGeometry args={[6, 0.2, 4]} />
      <meshStandardMaterial color="#e5e7eb" />
    </mesh>
  );
}

function Block({ position=[0,0.15,0], color="#f59e0b", onPress=()=>{} }: any) {
  const ref = useRef<THREE.Mesh>(null!);
  const [pressed, setPressed] = React.useState(false);

  return (
    <mesh ref={ref} position={position} onClick={() => { setPressed(p=>!p); onPress(!pressed); }}>
      <boxGeometry args={[1, 0.3, 1]} />
      <meshStandardMaterial color={pressed ? "#10b981" : color} />
    </mesh>
  );
}

export default function ThreeViewer(){
  return (
    <div className="w-full h-[70vh] bg-gray-100">
      <Canvas camera={{ position: [5,5,5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10,10,5]} intensity={0.8} />
        <Suspense fallback={null}>
          <Frame />
          <Block position={[-1,0.2,0.8]} />
          <Block position={[0,0.2,0]} color="#3b82f6" />
          <Block position={[1,0.2,-0.8]} color="#ef4444" />
        </Suspense>
        <OrbitControls enablePan enableRotate enableZoom />
      </Canvas>
      {/* Overlay controls (zoom/pan/rotate buttons) */}
      <div className="absolute left-4 top-40 flex flex-col gap-2">
        <button className="p-2 bg-white rounded">Zoom In</button>
        <button className="p-2 bg-white rounded">Zoom Out</button>
        <button className="p-2 bg-white rounded">Rotate</button>
      </div>
    </div>
  );
}
