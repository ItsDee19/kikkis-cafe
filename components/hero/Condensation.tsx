"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Tiny translucent droplets that drift slowly down the outside of the glass
 * and reset at the bottom. Very subtle — adds life without distracting.
 * Count is reduced on mobile by the caller.
 */
export default function Condensation({ count = 24 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const drops = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        angle: THREE.MathUtils.randFloat(-1.1, 1.1), // front-facing arc
        y: THREE.MathUtils.randFloat(-1.2, 1.2),
        speed: THREE.MathUtils.randFloat(0.0016, 0.005),
        r: THREE.MathUtils.randFloat(0.02, 0.05),
      })),
    [count],
  );

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const radius = 0.9; // approximate outer glass radius
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.y -= d.speed;
      if (d.y < -1.35) d.y = 1.25;
      dummy.position.set(
        Math.sin(d.angle) * radius,
        d.y,
        Math.cos(d.angle) * radius,
      );
      dummy.scale.setScalar(d.r);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial
        color="#ffffff"
        transparent
        opacity={0.32}
        roughness={0.05}
        metalness={0}
      />
    </instancedMesh>
  );
}
