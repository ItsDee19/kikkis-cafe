"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { useHeroProgress } from "@/lib/store/heroProgress";
import {
  GLASS_HEIGHT,
  GLASS_BOTTOM,
  GLASS_TOP,
  LIQUID_MAX_HEIGHT,
  LIQUID_BOTTOM,
  COLORS,
} from "./constants";

const { clamp, lerp } = THREE.MathUtils;
const MAX_YAW = Math.PI / 4; // ±45° drag limit

// Whipped-cream dome: [x, y, z, radius]
const CREAM_BLOBS: [number, number, number, number][] = [
  [0, 0.16, 0, 0.42],
  [0.32, 0.05, 0.05, 0.3],
  [-0.3, 0.06, -0.05, 0.3],
  [0.12, 0.1, 0.34, 0.28],
  [-0.16, 0.12, -0.3, 0.26],
  [0.18, 0.26, -0.12, 0.26],
  [-0.1, 0.28, 0.16, 0.24],
];

export default function CoffeeGlass({ isMobile }: { isMobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const liquidMat = useRef<THREE.MeshStandardMaterial>(null);
  const creamRef = useRef<THREE.Group>(null);
  const { gl } = useThree();

  // Drag / interaction state (refs — never trigger React re-renders).
  const dragYaw = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const lastInputAt = useRef(-9999);
  const clinkAt = useRef(-9999);
  const prevProgress = useRef(0);

  const colorLight = useMemo(() => new THREE.Color(COLORS.coffeeLight), []);
  const colorRich = useMemo(() => new THREE.Color(COLORS.coffeeRich), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  // Global pointer move/up so a drag continues outside the glass.
  useEffect(() => {
    const el = gl.domElement;
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - lastX.current;
      lastX.current = e.clientX;
      dragYaw.current = clamp(dragYaw.current + dx * 0.006, -MAX_YAW, MAX_YAW);
      lastInputAt.current = performance.now();
    };
    const onUp = () => {
      dragging.current = false;
    };
    el.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [gl]);

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    dragging.current = true;
    lastX.current = e.nativeEvent.clientX;
    lastInputAt.current = performance.now();
  };

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = useHeroProgress.getState().progress;

    // --- The fill: scale the liquid from the bottom up; its flat top cap
    //     is the meniscus. Colour shifts milky → rich as it rises. ---
    const fill = clamp(p, 0.02, 1);
    if (liquidRef.current) {
      liquidRef.current.scale.y = fill;
      liquidRef.current.position.y =
        LIQUID_BOTTOM + (fill * LIQUID_MAX_HEIGHT) / 2;
    }
    if (liquidMat.current) {
      tmpColor.copy(colorLight).lerp(colorRich, p);
      liquidMat.current.color.copy(tmpColor);
    }

    // --- Cream: gentle bob (anchored at the rim), plus one swirl at full. ---
    if (creamRef.current) {
      creamRef.current.position.y = GLASS_TOP + 0.05 + Math.sin(t * 1.6) * 0.02;
      const swirl = p > 0.98 ? (p - 0.98) * 9 : 0;
      creamRef.current.rotation.y = Math.sin(t * 0.6) * 0.05 + swirl;
    }

    // --- Clink: detect the 100% crossing once. ---
    if (prevProgress.current < 0.995 && p >= 0.995) clinkAt.current = t;
    prevProgress.current = p;

    if (!group.current) return;
    const g = group.current;

    // Hover parallax (lean toward the cursor) + drag + 2s auto-reset.
    const idle = performance.now() - lastInputAt.current > 2000;
    if (!dragging.current && idle) {
      dragYaw.current = lerp(dragYaw.current, 0, 0.04);
    }
    const targetYaw = dragYaw.current + state.pointer.x * 0.12;
    const targetPitch = -state.pointer.y * 0.07;
    g.rotation.y = lerp(g.rotation.y, targetYaw, 0.1);
    g.rotation.x = lerp(g.rotation.x, targetPitch, 0.1);

    // Clink micro-shake: damped wobble + tiny scale pulse for 0.7s.
    const since = t - clinkAt.current;
    if (since >= 0 && since < 0.7) {
      const decay = Math.exp(-since * 6);
      g.rotation.z = Math.sin(since * 38) * 0.05 * decay;
      g.scale.setScalar(1 + Math.sin(since * 30) * 0.02 * decay);
    } else {
      g.rotation.z = lerp(g.rotation.z, 0, 0.2);
      g.scale.setScalar(lerp(g.scale.x, 1, 0.2));
    }
  });

  return (
    <group ref={group} onPointerDown={onPointerDown}>
      {/* Glass wall (open tube; base added separately) */}
      <mesh>
        <cylinderGeometry args={[0.95, 0.78, GLASS_HEIGHT, 64, 1, true]} />
        {isMobile ? (
          <meshStandardMaterial
            color="#cfd8dd"
            transparent
            opacity={0.22}
            roughness={0.1}
            metalness={0}
            side={THREE.DoubleSide}
            envMapIntensity={1.2}
          />
        ) : (
          <meshPhysicalMaterial
            color="#dfe7ea"
            transparent
            opacity={0.16}
            roughness={0.08}
            metalness={0}
            transmission={0.92}
            thickness={0.6}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.12}
            side={THREE.DoubleSide}
            envMapIntensity={1.3}
          />
        )}
      </mesh>

      {/* Thick glass base */}
      <mesh position={[0, GLASS_BOTTOM + 0.04, 0]}>
        <cylinderGeometry args={[0.78, 0.78, 0.08, 64]} />
        <meshPhysicalMaterial
          color="#dfe7ea"
          transparent
          opacity={0.42}
          roughness={0.1}
          transmission={0.7}
          thickness={0.4}
          ior={1.45}
        />
      </mesh>

      {/* Liquid — scaled from the bottom each frame */}
      <mesh ref={liquidRef} position={[0, LIQUID_BOTTOM, 0]}>
        <cylinderGeometry args={[0.86, 0.7, LIQUID_MAX_HEIGHT, 48]} />
        <meshStandardMaterial
          ref={liquidMat}
          color={COLORS.coffeeLight}
          roughness={0.28}
          metalness={0}
          envMapIntensity={0.6}
        />
      </mesh>

      {/* Cream dome + straw (bobs as a group) */}
      <group ref={creamRef} position={[0, GLASS_TOP + 0.05, 0]}>
        {CREAM_BLOBS.map((b, i) => (
          <mesh key={i} position={[b[0], b[1], b[2]]}>
            <sphereGeometry args={[b[3], 24, 24]} />
            <meshStandardMaterial
              color={COLORS.cream}
              roughness={0.5}
              metalness={0}
              envMapIntensity={0.5}
            />
          </mesh>
        ))}
        <mesh position={[0.26, 0, 0.02]} rotation={[0, 0, -0.16]}>
          <cylinderGeometry args={[0.045, 0.045, 1.7, 20]} />
          <meshStandardMaterial
            color={COLORS.straw}
            roughness={0.4}
            metalness={0.1}
            envMapIntensity={0.7}
          />
        </mesh>
      </group>
    </group>
  );
}
