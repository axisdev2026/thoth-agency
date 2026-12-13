"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, ArrowRight, Sparkles } from "lucide-react";
import { Meteors } from "@/components/ui/meteors";
import dynamic from "next/dynamic";

const Hero3DCanvas = dynamic(
  () => import("@/components/Hero3DCanvas").then((mod) => mod.Hero3DCanvas),
  { ssr: false }
);

export function HeroReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sloganRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Slogan pill reveal
      gsap.fromTo(
        sloganRef.current,
        { opacity: 0, y: -20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
      );

      // 2. Kinetic Headline reveal (Word by Word)
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".kinetic-word");
        gsap.fromTo(
          words,
          { opacity: 0, y: 50, rotateX: -60, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 1,
            stagger: 0.08,
            ease: "power4.out",
            delay: 0.4,
          }
        );
      }

      // 3. Subtitle fade in
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 1.1 }
      );

      // 4. CTA buttons reveal
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.5)", delay: 1.3 }
      );

      // 5. Metrics bar reveal & numbers count up
      if (metricsRef.current) {
        const metricItems = metricsRef.current.querySelectorAll(".metric-item");
        gsap.fromTo(
          metricItems,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: metricsRef.current,
              start: "top 85%",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative pt-32 pb-24 px-6 overflow-hidden bg-[#0A0A0C]"
    >
      {/* Interactive 3D Canvas Background (THOTH Metallic Infinity Loop / TorusKnot) */}
      <Hero3DCanvas />

      {/* Glow Backdrops */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-[#F81020]/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[300px] bg-[#2A2A31]/40 blur-[140px] rounded-full pointer-events-none" />

      {/* Meteors */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Meteors number={18} />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center gap-7">
        {/* Slogan Pill */}
        <div
          ref={sloganRef}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#F81020]/40 bg-[#0A0A0C]/80 backdrop-blur-md text-xs md:text-sm font-black tracking-[0.2em] text-[#F81020] shadow-[0_0_20px_rgba(248,16,32,0.2)]"
        >
          <Zap className="w-4 h-4 text-[#F81020] animate-pulse" />
          <span>BUILD • AUTOMATE • SCALE</span>
          <Sparkles className="w-4 h-4 text-[#F81020]" />
        </div>

        {/* Kinetic Headline */}
        <h1
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#FFFFFF] leading-[1.05] perspective-1000"
        >
          <span className="inline-block kinetic-word mr-3">Convertimos</span>
          <span className="inline-block kinetic-word mr-3">tu</span>
          <span className="inline-block kinetic-word mr-3">operación</span>
          <span className="inline-block kinetic-word mr-3">en</span>
          <span className="inline-block kinetic-word mr-3">un</span>
          <br className="hidden sm:inline" />
          <span className="inline-block kinetic-word text-transparent bg-clip-text bg-gradient-to-r from-[#F81020] via-[#ff525e] to-[#ffffff] drop-shadow-[0_0_35px_rgba(248,16,32,0.5)]">
            sistema que corre solo.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="max-w-2xl text-lg md:text-xl text-[#F4F2EE]/75 font-normal leading-relaxed mt-2"
        >
          Diseñamos arquitectura de software de élite, automatizamos flujos críticos e impulsamos empresas con tecnología autónoma de alto impacto.
        </p>

        {/* Action Buttons */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-5 mt-4 w-full justify-center"
        >
          <a
            href="#contacto"
            data-cursor-text="INICIAR"
            className="w-full sm:w-auto px-9 py-4 rounded-xl bg-[#F81020] hover:bg-[#d40c1a] text-[#FFFFFF] font-bold text-base transition-all duration-300 shadow-[0_0_30px_rgba(248,16,32,0.5)] hover:shadow-[0_0_45px_rgba(248,16,32,0.8)] hover:scale-105 flex items-center justify-center gap-3 group border border-[#F81020]"
          >
            <span>Agenda una Consultoría</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </a>
          <a
            href="#portafolio"
            data-cursor-text="VER"
            className="w-full sm:w-auto px-9 py-4 rounded-xl border border-[#2A2A31] bg-[#2A2A31]/30 hover:bg-[#2A2A31]/70 hover:border-[#F81020]/40 text-[#F4F2EE] font-semibold text-base transition-all duration-300 backdrop-blur-sm flex items-center justify-center"
          >
            Explorar Portafolio
          </a>
        </div>

        {/* Metrics bar */}
        <div
          ref={metricsRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-[#2A2A31]/80 w-full max-w-4xl text-left"
        >
          <div className="metric-item border-l-2 border-[#F81020] pl-5">
            <div className="text-4xl md:text-5xl font-black text-[#FFFFFF] tracking-tight">
              100%
            </div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#F4F2EE]/60 mt-1">
              Sistemas Automatizados
            </div>
          </div>
          <div className="metric-item border-l-2 border-[#F81020] pl-5">
            <div className="text-4xl md:text-5xl font-black text-[#F81020] tracking-tight drop-shadow-[0_0_15px_rgba(248,16,32,0.4)]">
              24/7
            </div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#F4F2EE]/60 mt-1">
              Operación Autónoma
            </div>
          </div>
          <div className="metric-item border-l-2 border-[#FFFFFF]/30 pl-5 col-span-2 md:col-span-1">
            <div className="text-4xl md:text-5xl font-black text-[#FFFFFF] tracking-tight">
              0
            </div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#F4F2EE]/60 mt-1">
              Fricción Operativa
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
