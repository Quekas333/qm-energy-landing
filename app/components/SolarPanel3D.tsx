"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PW = 3.8;
const PH = 2.5;
const PD = 0.08;
const COLS = 12;
const ROWS = 8;

function seededRnd(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function SolarPanelMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const scanMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const edgeMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const cornerMeshRefs = useRef<(THREE.Mesh | null)[]>([]);

  const cells = useMemo(() => {
    const out: { x: number; y: number; w: number; h: number; key: string }[] = [];
    const mx = 0.055;
    const my = 0.055;
    const gx = 0.018;
    const gy = 0.015;
    const cw = (PW - mx * 2 - gx * (COLS - 1)) / COLS;
    const ch = (PH - my * 2 - gy * (ROWS - 1)) / ROWS;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        out.push({
          x: -PW / 2 + mx + c * (cw + gx) + cw / 2,
          y: -PH / 2 + my + r * (ch + gy) + ch / 2,
          w: cw - 0.008,
          h: ch - 0.008,
          key: `${r}-${c}`,
        });
      }
    }
    return out;
  }, []);

  const hLines = useMemo(() =>
    Array.from({ length: 14 }, (_, i) => ({
      y: -PH / 2 + (PH / 15) * (i + 1),
      w: PW * (0.45 + seededRnd(i * 5.3 + 2.1) * 0.5),
      x: (seededRnd(i * 3.7 + 0.4) - 0.5) * PW * 0.15,
    })), []);

  const vLines = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      x: -PW / 2 + (PW / 9) * (i + 1),
      h: PH * (0.25 + seededRnd(i * 4.1 + 1.7) * 0.45),
      y: (seededRnd(i * 2.9 + 0.8) - 0.5) * PH * 0.2,
    })), []);

  const allLineCount = hLines.length + vLines.length;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.rotation.x = Math.sin(t * 0.22) * 0.04;

    scanMeshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      const isH = i < hLines.length;
      const phase = isH ? t * 2.0 - i * 0.45 : t * 2.4 + i * 0.7;
      mat.opacity = 0.1 + (Math.sin(phase) * 0.5 + 0.5) * 0.55;
    });

    edgeMeshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.45 + Math.sin(t * 1.4 + i * 1.3) * 0.3;
    });

    cornerMeshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.55 + Math.sin(t * 2.8 + i * 1.1) * 0.38;
    });
  });

  const edges = useMemo(() => [
    { pos: [0, PH / 2 - 0.03, PD / 2 + 0.012] as [number, number, number], args: [PW - 0.1, 0.06, 1] as [number, number, number], axis: "h" },
    { pos: [0, -(PH / 2 - 0.03), PD / 2 + 0.012] as [number, number, number], args: [PW - 0.1, 0.06, 1] as [number, number, number], axis: "h" },
    { pos: [-(PW / 2 - 0.03), 0, PD / 2 + 0.012] as [number, number, number], args: [0.06, PH - 0.1, 1] as [number, number, number], axis: "v" },
    { pos: [PW / 2 - 0.03, 0, PD / 2 + 0.012] as [number, number, number], args: [0.06, PH - 0.1, 1] as [number, number, number], axis: "v" },
  ], []);

  const corners = useMemo<[number, number][]>(() => [
    [PW / 2, PH / 2],
    [-PW / 2, PH / 2],
    [PW / 2, -PH / 2],
    [-PW / 2, -PH / 2],
  ], []);

  return (
    <group ref={groupRef} position={[0.3, 0, 0]}>
      {/* Back mounting rail */}
      <mesh position={[0, 0, -PD / 2 - 0.06]}>
        <boxGeometry args={[PW + 0.3, 0.11, 0.06]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.92} roughness={0.08} />
      </mesh>

      {/* Main panel body */}
      <mesh>
        <boxGeometry args={[PW, PH, PD]} />
        <meshStandardMaterial color="#040d1a" metalness={0.8} roughness={0.18} />
      </mesh>

      {/* Glass overlay */}
      <mesh position={[0, 0, PD / 2 + 0.003]}>
        <boxGeometry args={[PW - 0.08, PH - 0.08, 0.004]} />
        <meshStandardMaterial
          color="#0a2060"
          metalness={0.1}
          roughness={0.02}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Solar cells */}
      {cells.map((cell) => (
        <mesh key={cell.key} position={[cell.x, cell.y, PD / 2 + 0.008]}>
          <planeGeometry args={[cell.w, cell.h]} />
          <meshStandardMaterial
            color="#08184a"
            metalness={0.3}
            roughness={0.55}
            emissive="#001860"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Cell grid lines (vertical bus bars) */}
      {Array.from({ length: COLS - 1 }, (_, i) => {
        const x = -PW / 2 + 0.055 + ((PW - 0.11) / COLS) * (i + 1) - 0.009;
        return (
          <mesh key={`vb${i}`} position={[x, 0, PD / 2 + 0.009]}>
            <planeGeometry args={[0.004, PH - 0.14]} />
            <meshBasicMaterial color="#0d2a6a" transparent opacity={0.6} />
          </mesh>
        );
      })}

      {/* Frame — dark anodized */}
      {([
        { pos: [0, PH / 2 + 0.042, 0.01] as [number,number,number], args: [PW + 0.1, 0.085, PD + 0.025] as [number,number,number] },
        { pos: [0, -(PH / 2 + 0.042), 0.01] as [number,number,number], args: [PW + 0.1, 0.085, PD + 0.025] as [number,number,number] },
        { pos: [-(PW / 2 + 0.042), 0, 0.01] as [number,number,number], args: [0.085, PH, PD + 0.025] as [number,number,number] },
        { pos: [PW / 2 + 0.042, 0, 0.01] as [number,number,number], args: [0.085, PH, PD + 0.025] as [number,number,number] },
      ] as { pos: [number,number,number]; args: [number,number,number] }[]).map((f, i) => (
        <mesh key={`frame${i}`} position={f.pos}>
          <boxGeometry args={f.args} />
          <meshStandardMaterial color="#2d2d2d" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}

      {/* Green edge glow strips */}
      {edges.map((e, i) => (
        <mesh
          key={`edge${i}`}
          position={e.pos}
          ref={(m) => { edgeMeshRefs.current[i] = m; }}
        >
          <planeGeometry args={e.args} />
          <meshBasicMaterial color="#22E07D" transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Corner glow halos */}
      {corners.map(([cx, cy], i) => (
        <mesh key={`halo${i}`} position={[cx, cy, PD / 2 + 0.016]}>
          <circleGeometry args={[0.22, 20]} />
          <meshBasicMaterial color="#22E07D" transparent opacity={0.18} />
        </mesh>
      ))}

      {/* Energy circuit lines — horizontal */}
      {hLines.map((line, i) => (
        <mesh
          key={`h${i}`}
          position={[line.x, line.y, PD / 2 + 0.014]}
          ref={(m) => { scanMeshRefs.current[i] = m; }}
        >
          <planeGeometry args={[line.w, 0.006]} />
          <meshBasicMaterial color="#22E07D" transparent opacity={0.4} />
        </mesh>
      ))}

      {/* Energy circuit lines — vertical */}
      {vLines.map((line, i) => (
        <mesh
          key={`v${i}`}
          position={[line.x, line.y, PD / 2 + 0.014]}
          ref={(m) => { scanMeshRefs.current[hLines.length + i] = m; }}
        >
          <planeGeometry args={[0.005, line.h]} />
          <meshBasicMaterial color="#22E07D" transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Junction box */}
      <mesh position={[0.1, 0, -PD / 2 - 0.04]}>
        <boxGeometry args={[0.24, 0.16, 0.06]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

function RisingParticles() {
  const count = 35;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const particles = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      x: 0.3 + (seededRnd(i * 7.1) - 0.5) * PW * 0.75,
      speed: 0.28 + seededRnd(i * 3.3) * 0.45,
      drift: (seededRnd(i * 5.9) - 0.5) * 0.08,
      phase: seededRnd(i * 2.7) * Math.PI * 2,
      size: 0.014 + seededRnd(i * 4.4) * 0.018,
    })), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const dummy = new THREE.Object3D();
    const totalH = PH * 2.5;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const progress = ((t * p.speed + p.phase) % totalH) / totalH;
      const y = -PH / 2 + progress * totalH;
      const fadeIn = Math.min(progress * 5, 1);
      const fadeOut = progress > 0.75 ? 1 - (progress - 0.75) / 0.25 : 1;
      const opacity = fadeIn * fadeOut;

      dummy.position.set(
        p.x + Math.sin(t * 0.6 + p.phase) * 0.12,
        y,
        PD / 2 + 0.06
      );
      dummy.scale.setScalar(p.size * opacity);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#22E07D" transparent opacity={0.9} />
    </instancedMesh>
  );
}

function HeroParticles() {
  const count = 90;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const data = useMemo(() => Array.from({ length: count }, (_, i) => ({
    offset: seededRnd(i * 6.1) * Math.PI * 2,
    speed: 0.25 + seededRnd(i * 4.3) * 0.35,
    radius: 1.4 + seededRnd(i * 3.7) * 3.6,
    size: 0.013 + seededRnd(i * 2.8) * 0.012,
  })), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const d = data[i];
      const angle = d.offset + t * d.speed;
      const r = d.radius;
      dummy.position.set(
        Math.cos(angle) * r * 0.68 + 0.3,
        Math.sin(angle * 0.65) * r * 0.44,
        Math.sin(angle * 0.48) * 1.1
      );
      const pulse = d.size + Math.sin(t * 2.5 + i) * 0.005;
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#22E07D" transparent opacity={0.32} />
    </instancedMesh>
  );
}

function BackgroundGlow() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.05;
  });
  return (
    <mesh ref={meshRef} position={[0.3, 0, -1.2]}>
      <planeGeometry args={[PW * 2.8, PH * 2.8]} />
      <meshBasicMaterial color="#002a12" transparent opacity={0.12} />
    </mesh>
  );
}

export default function SolarPanel3D() {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 7.2], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.18} />
      <directionalLight position={[8, 8, 8]} intensity={2.8} color="#ffffff" castShadow />
      <directionalLight position={[-5, 3, 6]} intensity={0.5} color="#aaaaee" />
      {/* Strong green glow lights */}
      <pointLight position={[0.3, 0, 2.5]} intensity={4} color="#22E07D" distance={6} />
      <pointLight position={[0.3, 0, -1.5]} intensity={2} color="#22E07D" distance={5} />
      <pointLight position={[-2.5, 2, 1.5]} intensity={1.2} color="#00cc66" distance={7} />
      <pointLight position={[3, -1.5, 1]} intensity={1.2} color="#00cc66" distance={7} />
      <BackgroundGlow />
      <SolarPanelMesh />
      <RisingParticles />
      <HeroParticles />
    </Canvas>
  );
}
