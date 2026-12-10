"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const DOLLY_VH = 1;
const Z_START = 6;
const Z_END = 3.4;

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function Core() {
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const progress = useRef(0);
  const viewport = useThree((s) => s.viewport);
  const narrow = viewport.width < 5;
  const startX = viewport.width * (narrow ? 0.05 : 0.2);

  useFrame((state, delta) => {
    if (!tilt.current || !spin.current) return;

    const raw = THREE.MathUtils.clamp(
      window.scrollY / (window.innerHeight * DOLLY_VH),
      0,
      1
    );
    progress.current = THREE.MathUtils.lerp(progress.current, raw, 0.08);
    const p = easeInOut(progress.current);

    // dolly in
    state.camera.position.z = THREE.MathUtils.lerp(Z_START, Z_END, p);

    // fade the canvas past the hero so text stays readable
    state.gl.domElement.style.opacity = String(THREE.MathUtils.lerp(1, 0.22, p));

    // drift from the right to the centre
    tilt.current.position.x = THREE.MathUtils.lerp(startX, 0, p);

    spin.current.rotation.y += delta * (0.15 + p * 0.35);

    tilt.current.rotation.x = THREE.MathUtils.lerp(
      tilt.current.rotation.x,
      -state.pointer.y * 0.25,
      0.05
    );
    tilt.current.rotation.z = THREE.MathUtils.lerp(
      tilt.current.rotation.z,
      state.pointer.x * 0.15,
      0.05
    );
  });

  return (
    <group ref={tilt} position={[startX, 0, 0]} scale={narrow ? 0.7 : 1}>
      <group ref={spin}>
        <mesh>
          <icosahedronGeometry args={[1.6, 1]} />
          <meshBasicMaterial
            color="#0a0a0a"
            polygonOffset
            polygonOffsetFactor={1}
            polygonOffsetUnits={1}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.6, 1]} />
          <meshBasicMaterial color="#b6ff00" wireframe />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, Z_START], fov: 45 }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <Core />
      </Canvas>
    </div>
  );
}