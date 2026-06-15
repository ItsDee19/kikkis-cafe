"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import HeroLights from "./HeroLights";
import CoffeeGlass from "./CoffeeGlass";
import Condensation from "./Condensation";

/**
 * The R3F canvas. Loaded via next/dynamic({ ssr:false }) by HeroSection.
 * The Environment is built from inline Lightformers (no network HDR) so the
 * glass gets believable reflections while staying fully self-contained.
 */
export default function Hero3D({
  isMobile,
  active = true,
}: {
  isMobile: boolean;
  active?: boolean;
}) {
  return (
    <Canvas
      // Pause the render loop entirely once the hero scrolls out of view.
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.55, isMobile ? 9 : 7.6], fov: 32 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <HeroLights />
      <Suspense fallback={null}>
        <CoffeeGlass isMobile={isMobile} />
        <Condensation count={isMobile ? 10 : 26} />
        <ContactShadows
          position={[0, -1.45, 0]}
          opacity={0.55}
          scale={7}
          blur={2.8}
          far={3.2}
          color="#000000"
          resolution={512}
        />
        <Environment resolution={256}>
          {/* Warm key */}
          <Lightformer
            intensity={2.2}
            color="#ffd9a0"
            position={[-3, 3, 2]}
            scale={[6, 6, 1]}
          />
          {/* Cool café-window rim */}
          <Lightformer
            intensity={0.9}
            color="#9fb4c9"
            position={[3, 1, 2]}
            scale={[5, 5, 1]}
          />
          {/* Warm floor bounce */}
          <Lightformer
            intensity={1.1}
            color="#3a2a18"
            position={[0, -3, -2]}
            scale={[10, 6, 1]}
          />
        </Environment>
      </Suspense>

      {/* Bloom on the liquid surface + cream highlight (skipped on mobile). */}
      {!isMobile && (
        <EffectComposer>
          <Bloom
            intensity={0.45}
            luminanceThreshold={0.6}
            luminanceSmoothing={0.25}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}
