"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Abstract metallic sculpture: a torus-knot core wrapped in a faint
 * wireframe shell. It leans toward the pointer (lerped, delta-based)
 * and drifts slowly — no generic spinning sphere.
 */
function Sculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    if (reducedMotion) return;

    const { x, y } = state.pointer;
    // Lean toward the pointer, eased; slow continuous drift otherwise.
    g.rotation.y += ((x * 0.55 + state.clock.elapsedTime * 0.12) - g.rotation.y) * Math.min(1, delta * 2.2);
    g.rotation.x += ((-y * 0.35) - g.rotation.x) * Math.min(1, delta * 2.2);
    g.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;

    if (shell.current) {
      shell.current.rotation.y -= delta * 0.08;
      shell.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[1.15, 0.38, 220, 32]} />
        <meshPhysicalMaterial
          color="#4e4e58"
          metalness={1}
          roughness={0.2}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
        />
      </mesh>
      <mesh ref={shell} scale={1.65}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#c8ff00" wireframe transparent opacity={0.07} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
      tabIndex={-1}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 4]} intensity={2.2} color="#f4f1ea" />
      <pointLight position={[-5, -2, 2]} intensity={14} color="#c8ff00" />
      <pointLight position={[3, -4, -2]} intensity={8} color="#7aa2ff" />
      <Sculpture reducedMotion={reducedMotion} />
    </Canvas>
  );
}
