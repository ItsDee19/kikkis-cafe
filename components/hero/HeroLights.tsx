"use client";

/**
 * Café-window lighting: a warm amber key from the upper-left and a soft
 * cool blue-grey rim from the right. (The Environment in Hero3D adds the
 * reflections that sell the glass.)
 */
export default function HeroLights() {
  return (
    <>
      <ambientLight intensity={0.3} color="#ffe9c8" />
      {/* Warm studio key — upper-left */}
      <directionalLight position={[-4, 5, 3]} intensity={1.4} color="#ffb35c" />
      {/* Cool rim — right */}
      <directionalLight position={[5, 1.5, 2]} intensity={0.6} color="#9fb4c9" />
      {/* Gentle golden fill from above */}
      <pointLight position={[0, 2.6, 3]} intensity={0.5} color="#f2b84b" />
    </>
  );
}
