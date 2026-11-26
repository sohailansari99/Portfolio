import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Track mouse for tilt effect
let mousePos = { x: 0, y: 0 };
if (typeof window !== 'undefined') {
  window.addEventListener('mousemove', (e) => {
    mousePos = {
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: -(e.clientY / window.innerHeight - 0.5) * 2,
    };
  });
}

interface FloatingBlockProps {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  delay?: number;
}

function FloatingBlock({ position, size, color, delay = 0 }: FloatingBlockProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const originalY = position[1];

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime() + delay;
      meshRef.current.position.y = originalY + Math.sin(time * 0.8) * 0.15;
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.4} />
    </mesh>
  );
}

function ContactShadow() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
      <circleGeometry args={[2.5, 32]} />
      <meshBasicMaterial color="#000000" transparent opacity={0.15} />
    </mesh>
  );
}

function ContainerBlocks() {
  const groupRef = useRef<THREE.Group>(null);
  const targetRot = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (groupRef.current) {
      // Smooth damping based on mouse position
      targetRot.current.x = mousePos.y * 0.3;
      targetRot.current.y = mousePos.x * 0.3;

      groupRef.current.rotation.x += (targetRot.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRot.current.y - groupRef.current.rotation.y) * 0.05;

      // Subtle idle rotation
      const time = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base container block */}
      <FloatingBlock position={[0, -1, 0]} size={[3, 0.4, 3]} color="#B94A2A" delay={0} />

      {/* Middle microservice block */}
      <FloatingBlock position={[0, -0.4, 0]} size={[2.4, 0.6, 2.4]} color="#ECE8DD" delay={0.2} />

      {/* Upper runtime block */}
      <FloatingBlock position={[0, 0.3, 0]} size={[1.8, 0.6, 1.8]} color="#2E4638" delay={0.4} />

      {/* Top status indicator cube */}
      <FloatingBlock position={[0, 0.9, 0]} size={[1, 0.4, 1]} color="#E0764A" delay={0.6} />

      {/* Orbiting small blocks representing services */}
      <FloatingBlock position={[2, 0, 0]} size={[0.3, 0.3, 0.3]} color="#B94A2A" delay={0.1} />
      <FloatingBlock position={[-2, 0.5, 0]} size={[0.3, 0.3, 0.3]} color="#2E4638" delay={0.3} />
      <FloatingBlock position={[0, 1.5, 2]} size={[0.3, 0.3, 0.3]} color="#E0764A" delay={0.5} />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="w-full h-[450px] bg-surface border border-line rounded-md relative overflow-hidden">
      <Canvas
        camera={{ position: [4, 3, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        <ContactShadow />
        <ContainerBlocks />
      </Canvas>
      <div className="absolute bottom-4 left-4 mono text-[10px] text-muted">
        [3D Container Stack / R3F]
      </div>
    </div>
  );
}
