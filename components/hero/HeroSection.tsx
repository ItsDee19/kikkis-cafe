"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useHeroProgress } from "@/lib/store/heroProgress";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { useWebGLAvailable } from "@/lib/hooks/useWebGLAvailable";
import { useIsMobile } from "@/lib/hooks/useIsMobile";
import HeroOverlay from "./HeroOverlay";
import StaticHeroFallback from "./StaticHeroFallback";

// Lazy, client-only — keeps three.js out of the server bundle and the
// initial paint, and lets the Loader cover canvas warm-up.
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

/**
 * Pins the hero for ~200vh via CSS sticky (a 300vh wrapper around a 100vh
 * sticky stage). A scrub ScrollTrigger reports [0,1] progress into the
 * store, which drives the fill. No GSAP DOM pin → no conflict with Lenis.
 */
export default function HeroSection() {
  const reduced = useReducedMotion();
  const webgl = useWebGLAvailable();
  const isMobile = useIsMobile();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const setProgress = useHeroProgress((s) => s.setProgress);
  const [inView, setInView] = useState(true);

  const useFallback = reduced || webgl === false;

  useEffect(() => {
    if (useFallback || webgl === null || !wrapperRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const wrapper = wrapperRef.current;
    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => setProgress(self.progress),
    });
    ScrollTrigger.refresh();

    // Pause the WebGL loop when the hero is off-screen (battery / GPU).
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    obs.observe(wrapper);

    return () => {
      st.kill();
      obs.disconnect();
    };
  }, [useFallback, webgl, setProgress]);

  // Static hero during SSR + WebGL detection, and as the reduced-motion /
  // no-WebGL fallback. Guarantees a real <h1> in the initial HTML (SEO) and
  // graceful no-JS behaviour; swaps to the 3D stage once WebGL is confirmed.
  if (useFallback || webgl === null) return <StaticHeroFallback />;

  return (
    <div ref={wrapperRef} className="relative h-[160vh] w-full">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#f9ecd2,#e7cda1_70%,#d6b787)]">
        <Hero3D isMobile={isMobile} active={inView} />
        <HeroOverlay />
      </div>
    </div>
  );
}
