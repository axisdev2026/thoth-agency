"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const tickerRef = useRef<((time: number) => void) | null>(null);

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
        smoothTouch: false,
      });

      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      const updateTicker = (time: number) => {
        lenis.raf(time * 1000);
      };

      tickerRef.current = updateTicker;

      gsap.ticker.add(updateTicker);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      if (lenisRef.current) {
        if (tickerRef.current) gsap.ticker.remove(tickerRef.current);
        lenisRef.current.destroy();
        lenisRef.current = null;
        tickerRef.current = null;
      }
    };
  }, []);

  return <>{children}</>;
}
