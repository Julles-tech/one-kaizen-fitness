"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const ELECTRIC = "#29a9e0";
const ELECTRIC_BRIGHT = "#6ecdf5";
const EMBER = "#f4a93e";

function OrbitRing({
  radius,
  tilt,
  speed,
  color,
  thickness = 0.02,
  reduced,
}: {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  color: string;
  thickness?: number;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.z += delta * speed;
  });
  return (
    <group ref={ref} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, thickness, 16, 96]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.35}
          metalness={0.4}
        />
      </mesh>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[thickness * 3.2, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

export function KaizenObject({ reduced = false }: { reduced?: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const scale = useMemo(() => {
    const s = Math.min(viewport.width, viewport.height) / 5.5;
    return THREE.MathUtils.clamp(s, 0.72, 1.35);
  }, [viewport.width, viewport.height]);

  useFrame((state, delta) => {
    if (reduced) return;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.x += delta * 0.08;
    }
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
      // gentle parallax toward pointer
      const targetX = state.pointer.x * 0.25;
      const targetY = state.pointer.y * 0.15;
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.02;
      groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.02;
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={ELECTRIC}
          emissive={ELECTRIC}
          emissiveIntensity={0.35}
          wireframe
          roughness={0.2}
        />
      </mesh>
      <mesh scale={0.62}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial
          color={ELECTRIC_BRIGHT}
          emissive={ELECTRIC_BRIGHT}
          emissiveIntensity={0.5}
          roughness={0.25}
          metalness={0.6}
          transparent
          opacity={0.85}
        />
      </mesh>

      <OrbitRing radius={1.9} tilt={[Math.PI / 2.4, 0, 0]} speed={0.35} color={ELECTRIC} reduced={reduced} />
      <OrbitRing radius={2.35} tilt={[Math.PI / 3.2, Math.PI / 5, 0]} speed={-0.22} color={EMBER} thickness={0.016} reduced={reduced} />
      <OrbitRing radius={2.75} tilt={[Math.PI / 1.8, -Math.PI / 6, 0]} speed={0.15} color={ELECTRIC_BRIGHT} thickness={0.012} reduced={reduced} />

      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={40} color={ELECTRIC_BRIGHT} />
      <pointLight position={[-4, -2, -3]} intensity={20} color={EMBER} />
    </group>
  );
}
