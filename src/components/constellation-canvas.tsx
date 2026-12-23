"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { initiatives } from "@/content/initiatives";
import { buildNetworkLayout } from "@/lib/network-layout";

const COLORS: Record<string, string> = {
  speaking: "#8b5cf6",
  wellness: "#34d399",
  startup: "#fb7185",
  network: "#8b5cf6",
  theatre: "#fb7185",
  career: "#34d399",
  industry: "#f59e0b",
};

const LAYOUT = buildNetworkLayout(initiatives.length);

function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function Dust() {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const count = 620;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.6 + seeded(i) * 3.4;
      const theta = seeded(i + 91) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i + 17) - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.62;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.018;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.022} color="#8b5cf6" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Network({
  hovered,
  onHover,
  onSelect,
}: {
  hovered: number | null;
  onHover: (i: number | null) => void;
  onSelect: (i: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { pointer, viewport } = useThree();
  const [dummy] = useState(() => new THREE.Object3D());

  const colorArray = useMemo(() => {
    const arr = new Float32Array(initiatives.length * 3);
    initiatives.forEach((item, i) => {
      const c = new THREE.Color(COLORS[item.categories[0]] ?? "#8b5cf6");
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    });
    return arr;
  }, []);

  const lineGeometry = useMemo(() => {
    const pts: number[] = [];
    LAYOUT.links.forEach(([a, b]) => {
      pts.push(...LAYOUT.points3d[a], ...LAYOUT.points3d[b]);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const scroll = typeof window !== "undefined" ? window.scrollY : 0;
    const targetY = pointer.x * 0.28 + scroll * 0.00045;
    const targetX = -pointer.y * 0.16;
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 2.4);
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 2.4);
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.06 - scroll * 0.0009;

    if (!mesh.current) return;
    initiatives.forEach((_, i) => {
      const [x, y, z] = LAYOUT.points3d[i];
      const base = viewport.width < 6 ? 0.9 : 1;
      const scale = (hovered === i ? 1.85 : 1) * base;
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#8b5cf6" transparent opacity={0.22} depthWrite={false} />
      </lineSegments>

      <instancedMesh
        ref={mesh}
        args={[undefined, undefined, initiatives.length]}
        onPointerMove={(e) => {
          e.stopPropagation();
          onHover(typeof e.instanceId === "number" ? e.instanceId : null);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          if (typeof e.instanceId === "number") onSelect(e.instanceId);
        }}
      >
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial
          vertexColors
          emissive="#ffffff"
          emissiveIntensity={0.12}
          roughness={0.35}
          metalness={0.1}
        />
        <instancedBufferAttribute attach="instanceColor" args={[colorArray, 3]} />
      </instancedMesh>

      {LAYOUT.points3d.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[hovered === i ? 0.34 : 0.22, 20, 20]} />
          <meshBasicMaterial
            color={COLORS[initiatives[i].categories[0]] ?? "#8b5cf6"}
            transparent
            opacity={hovered === i ? 0.22 : 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ConstellationCanvas({
  onHover,
  onSelect,
  hovered,
}: {
  hovered: number | null;
  onHover: (i: number | null) => void;
  onSelect: (i: number) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <AdaptiveDpr pixelated={false} />
      <ambientLight intensity={0.9} />
      <pointLight position={[4, 3, 5]} intensity={38} color="#ffffff" />
      <pointLight position={[-5, -2, 2]} intensity={22} color="#8b5cf6" />
      <Dust />
      <Network hovered={hovered} onHover={onHover} onSelect={onSelect} />
    </Canvas>
  );
}
