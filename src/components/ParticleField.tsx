"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count = 3000 }) {
  const mesh = useRef<THREE.Points>(null!);
  const light = useRef<THREE.PointLight>(null!);

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    const purple = new THREE.Color("#8B5CF6");
    const cyan = new THREE.Color("#06B6D4");
    const pink = new THREE.Color("#EC4899");
    const palette = [purple, cyan, pink];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      siz[i] = Math.random() * 0.05 + 0.01;
    }
    return [pos, col, siz];
  }, [count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    mesh.current.rotation.y = t * 0.03;
    mesh.current.rotation.x = Math.sin(t * 0.02) * 0.1;

    if (light.current) {
      light.current.position.x = Math.sin(t * 0.5) * 5;
      light.current.position.z = Math.cos(t * 0.5) * 5;
    }

    const posArr = mesh.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 1] += Math.sin(t + i * 0.01) * 0.001;
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <>
      <pointLight ref={light} color="#8B5CF6" intensity={2} distance={15} />
      <pointLight position={[0, 5, 0]} color="#06B6D4" intensity={1} distance={20} />
      <points ref={mesh}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
}

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.1;
    groupRef.current.rotation.x = Math.sin(t * 0.05) * 0.2;
  });

  return (
    <group ref={groupRef}>
      <mesh position={[3, 1, -2]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#8B5CF6" wireframe emissive="#8B5CF6" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-3, -1, -1]}>
        <icosahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial color="#06B6D4" wireframe emissive="#06B6D4" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, -2, -3]}>
        <torusGeometry args={[0.5, 0.15, 8, 16]} />
        <meshStandardMaterial color="#EC4899" wireframe emissive="#EC4899" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

export default function ParticleField() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 2]}>
        <fog attach="fog" args={["#050508", 5, 25]} />
        <ambientLight intensity={0.1} />
        <Particles />
        <FloatingGeometry />
      </Canvas>
    </div>
  );
}
