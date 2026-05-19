"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function StylizedTooth() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle rotation
      groupRef.current.rotation.y += delta * 0.4;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} scale={1.3}>
        {/* Crown base */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[1.2, 0.8, 1]} />
          <MeshTransmissionMaterial
            samples={4}
            thickness={2}
            chromaticAberration={0.05}
            roughness={0.05}
            transmission={0.9}
            color="#ffffff"
          />
        </mesh>
        
        {/* Crown cusps (top bumps) */}
        <mesh position={[-0.35, 0.8, 0.25]}>
            <sphereGeometry args={[0.35, 32, 32]} />
            <MeshTransmissionMaterial samples={4} thickness={2} roughness={0.05} transmission={0.9} color="#ffffff" />
        </mesh>
        <mesh position={[0.35, 0.8, 0.25]}>
            <sphereGeometry args={[0.35, 32, 32]} />
            <MeshTransmissionMaterial samples={4} thickness={2} roughness={0.05} transmission={0.9} color="#ffffff" />
        </mesh>
        <mesh position={[-0.35, 0.8, -0.25]}>
            <sphereGeometry args={[0.35, 32, 32]} />
            <MeshTransmissionMaterial samples={4} thickness={2} roughness={0.05} transmission={0.9} color="#ffffff" />
        </mesh>
        <mesh position={[0.35, 0.8, -0.25]}>
            <sphereGeometry args={[0.35, 32, 32]} />
            <MeshTransmissionMaterial samples={4} thickness={2} roughness={0.05} transmission={0.9} color="#ffffff" />
        </mesh>

        {/* Roots */}
        <mesh position={[-0.3, -0.5, 0]} rotation={[0, 0, -0.15]}>
          <capsuleGeometry args={[0.25, 1.2, 16, 16]} />
          <MeshTransmissionMaterial samples={4} thickness={2} roughness={0.05} transmission={0.9} color="#ffffff" />
        </mesh>
        <mesh position={[0.3, -0.5, 0]} rotation={[0, 0, 0.15]}>
          <capsuleGeometry args={[0.25, 1.2, 16, 16]} />
          <MeshTransmissionMaterial samples={4} thickness={2} roughness={0.05} transmission={0.9} color="#ffffff" />
        </mesh>
      </group>
    </Float>
  );
}

export default function ThreeDElement() {
  return (
    <div className="absolute bottom-10 right-10 md:bottom-20 md:right-20 w-64 h-64 md:w-[400px] md:h-[400px] z-20 pointer-events-none opacity-90 drop-shadow-2xl">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        <pointLight position={[-10, -10, -10]} intensity={1} />
        
        <StylizedTooth />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
