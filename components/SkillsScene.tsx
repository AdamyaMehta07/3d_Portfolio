"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { orbits } from "@/data/resume";

function Ring({ radius, speed, items }: (typeof orbits)[number]) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * speed;
  });

  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.005, radius + 0.005, 128]} />
        <meshBasicMaterial
          color="#b6ff00"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {items.map((label, k) => {
        const a = (k / items.length) * Math.PI * 2;
        return (
          <group
            key={label}
            position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]}
          >
            <mesh>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshBasicMaterial color="#b6ff00" />
            </mesh>
            <Billboard>
              <Text
                position={[0, 0.28, 0]}
                fontSize={0.22}
                color="#e8e6df"
                anchorX="center"
                anchorY="middle"
                letterSpacing={0.08}
                outlineWidth={0.02}
                outlineColor="#0a0a0a"
              >
                {label.toUpperCase()}
              </Text>
            </Billboard>
          </group>
        );
      })}
    </group>
  );
}

function Rig() {
  const tilt = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!tilt.current) return;
    tilt.current.rotation.x = THREE.MathUtils.lerp(
      tilt.current.rotation.x,
      0.5 - state.pointer.y * 0.25,
      0.05
    );
    tilt.current.rotation.z = THREE.MathUtils.lerp(
      tilt.current.rotation.z,
      state.pointer.x * 0.12,
      0.05
    );
  });

  return (
    <group ref={tilt}>
      <mesh>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial color="#b6ff00" wireframe />
      </mesh>
      {orbits.map((o) => (
        <Ring key={o.name} {...o} />
      ))}
    </group>
  );
}

export default function SkillsScene({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 10], fov: 45 }}
    >
      <Rig />
    </Canvas>
  );
}