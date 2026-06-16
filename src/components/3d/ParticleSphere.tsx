"use client";

import { useRef, useMemo, Suspense, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function NetworkNodes() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  const nodes = useMemo(() => {
    const count = 80;
    const positions: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 2.2;
      positions.push(new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      ));
    }
    return positions;
  }, []);

  const lineGeometries = useMemo(() => {
    const pairs: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.4) {
          pairs.push([i, j]);
        }
      }
    }
    return pairs.map(([a, b]) => new THREE.BufferGeometry().setFromPoints([nodes[a], nodes[b]]));
  }, [nodes]);

  useEffect(() => {
    return () => lineGeometries.forEach((g) => g.dispose());
  }, [lineGeometries]);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
      groupRef.current.rotation.x += mouse.y * 0.0008;
      groupRef.current.rotation.y += mouse.x * 0.0008;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core glowing sphere */}
      <Sphere args={[1.6, 64, 64]}>
        <MeshDistortMaterial
          color="#1e40af"
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          opacity={0.15}
          transparent
        />
      </Sphere>

      {/* Network nodes */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial
            color={i % 5 === 0 ? "#60a5fa" : i % 3 === 0 ? "#818cf8" : "#38bdf8"}
            emissive={i % 5 === 0 ? "#2563eb" : "#1d4ed8"}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Connection lines */}
      {lineGeometries.map((geo, i) => (
        <line key={i}>
          <primitive object={geo} attach="geometry" />
          <lineBasicMaterial
            attach="material"
            color="#3b82f6"
            opacity={0.15}
            transparent
          />
        </line>
      ))}
    </group>
  );
}

const PARTICLE_COUNT = 200;
const PARTICLE_POSITIONS = new Float32Array(PARTICLE_COUNT * 3);
const PARTICLE_COLORS = new Float32Array(PARTICLE_COUNT * 3);
for (let i = 0; i < PARTICLE_COUNT; i++) {
  PARTICLE_POSITIONS[i * 3] = (Math.random() - 0.5) * 12;
  PARTICLE_POSITIONS[i * 3 + 1] = (Math.random() - 0.5) * 12;
  PARTICLE_POSITIONS[i * 3 + 2] = (Math.random() - 0.5) * 8;
  PARTICLE_COLORS[i * 3] = 0.2 + Math.random() * 0.4;
  PARTICLE_COLORS[i * 3 + 1] = 0.4 + Math.random() * 0.4;
  PARTICLE_COLORS[i * 3 + 2] = 0.8 + Math.random() * 0.2;
}

function FloatingParticles() {
  const meshRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.04;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[PARTICLE_POSITIONS, 3]} />
        <bufferAttribute attach="attributes-color" args={[PARTICLE_COLORS, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors sizeAttenuation transparent opacity={0.6} />
    </points>
  );
}

function TechRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.3;
      ring1.current.rotation.y = t * 0.2;
    }
    if (ring2.current) {
      ring2.current.rotation.y = -t * 0.25;
      ring2.current.rotation.z = t * 0.15;
    }
    if (ring3.current) {
      ring3.current.rotation.x = -t * 0.2;
      ring3.current.rotation.z = t * 0.3;
    }
  });

  return (
    <>
      <mesh ref={ring1}>
        <torusGeometry args={[2.8, 0.012, 8, 120]} />
        <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" emissiveIntensity={0.5} transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.2, 0.008, 8, 120]} />
        <meshStandardMaterial color="#818cf8" emissive="#4f46e5" emissiveIntensity={0.4} transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring3} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[3.6, 0.006, 8, 120]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.4} transparent opacity={0.25} />
      </mesh>
    </>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#818cf8" />
      <pointLight position={[0, 0, 5]} intensity={0.6} color="#38bdf8" />
      <FloatingParticles />
      <NetworkNodes />
      <TechRings />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        maxPolarAngle={Math.PI}
        minPolarAngle={0}
      />
    </>
  );
}

export default function ParticleSphere() {
  return (
    <div className="w-full h-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
