import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Sparkles } from '@react-three/drei';
import * as THREE from 'three';



export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -5]} intensity={2} color="#D4AF37" />
        <pointLight position={[0, 5, -5]} intensity={2} color="#ffb6c1" />
        
        {/* Intense Glitters (Sparkles) */}
        <Sparkles count={400} scale={15} size={4} speed={0.5} opacity={0.8} color="#FFD700" />
        <Sparkles count={300} scale={20} size={6} speed={0.3} opacity={0.6} color="#ffffff" />
        <Sparkles count={200} scale={25} size={8} speed={0.6} opacity={0.4} color="#e6e6fa" />


      </Canvas>
    </div>
  );
}
