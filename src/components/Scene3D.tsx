import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import type { Mesh } from "three";

/**
 * Cross-section of a stepped flanged/machined bushing (matches the real cast
 * parts in the catalogue — flange, collar, raised boss, bored through),
 * revolved 360° into a hollow solid.
 */
function useBushingGeometry() {
  return useMemo(() => {
    const points = [
      new THREE.Vector2(1.0, -0.55),
      new THREE.Vector2(1.0, -0.44),
      new THREE.Vector2(0.62, -0.3),
      new THREE.Vector2(0.62, -0.05),
      new THREE.Vector2(0.46, 0.1),
      new THREE.Vector2(0.46, 0.48),
      new THREE.Vector2(0.3, 0.58),
      new THREE.Vector2(0.18, 0.58),
      new THREE.Vector2(0.18, -0.55),
      new THREE.Vector2(1.0, -0.55),
    ];
    return new THREE.LatheGeometry(points, 128);
  }, []);
}

function Bushing({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const meshRef = useRef<Mesh>(null);
  const lastScroll = useRef(scrollYProgress.get());
  const geometry = useBushingGeometry();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.12;

    const scroll = scrollYProgress.get();
    const scrollDelta = scroll - lastScroll.current;
    lastScroll.current = scroll;
    meshRef.current.rotation.x += scrollDelta * 6;
    meshRef.current.rotation.y += scrollDelta * 4;

    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;

    const pointer = state.pointer;
    meshRef.current.rotation.z = pointer.x * 0.08;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} scale={1.35} rotation={[0.5, 0, 0.15]}>
      <meshPhysicalMaterial color="#cacdd1" metalness={1} roughness={0.32} envMapIntensity={1.4} />
    </mesh>
  );
}

/** Procedural studio softbox — no HDR/CDN fetch, built entirely from local geometry. */
function Studio() {
  return (
    <Environment resolution={256}>
      <Lightformer form="rect" intensity={4} color="#ffffff" position={[0, 4, 3]} scale={[6, 3, 1]} />
      <Lightformer form="rect" intensity={2} color="#dfeaf2" position={[-4, 1, 2]} scale={[3, 4, 1]} rotation={[0, Math.PI / 4, 0]} />
      <Lightformer form="rect" intensity={2.5} color="#fff2e6" position={[4, 0, 2]} scale={[3, 4, 1]} rotation={[0, -Math.PI / 4, 0]} />
      <Lightformer form="ring" intensity={3} color="#ffffff" position={[0, -3, -2]} scale={5} />
    </Environment>
  );
}

export function Scene3D({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.5], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 3, 5]} intensity={35} color="#ffffff" />
      <pointLight position={[-3, 4, -4]} intensity={20} color="#cfe8f2" />
      <Studio />
      <Bushing scrollYProgress={scrollYProgress} />
    </Canvas>
  );
}

export default Scene3D;
