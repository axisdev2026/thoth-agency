"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reqIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!lenisRef.current) {
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      // Clean requestAnimationFrame loop for Lenis
      const raf = (time: number) => {
        lenis.raf(time);
        reqIdRef.current = requestAnimationFrame(raf);
      };

      reqIdRef.current = requestAnimationFrame(raf);

      // Sync GSAP ticker to avoid double updates/lags
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      if (lenisRef.current) {
        if (reqIdRef.current !== null) {
          cancelAnimationFrame(reqIdRef.current);
        }
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return <>{children}</>;
}
