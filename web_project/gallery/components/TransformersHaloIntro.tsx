"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Sparkles, Terminal } from "lucide-react";
import Image from "next/image";

interface TransformersHaloIntroProps {
  onComplete: () => void;
}

export function TransformersHaloIntro({ onComplete }: TransformersHaloIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const platesRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const [isSkipped, setIsSkipped] = useState(false);

  useEffect(() => {
    if (isSkipped) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            scale: 1.05,
            duration: 0.6,
            ease: "power2.inOut",
            onComplete: onComplete,
          });
        },
      });

      // 1. HUD tactical grid & radar sweep
      tl.fromTo(
        hudRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
      );

      // 2. Mechanical plates assembling (Transformers style)
      if (platesRef.current) {
        const plates = platesRef.current.children;
        tl.fromTo(
          plates,
          {
            opacity: 0,
            x: (i: number) => (i % 2 === 0 ? -200 : 200),
            y: (i: number) => (i < 2 ? -140 : 140),
            rotation: (i: number) => i * 45 - 20,
          },
          {
            opacity: 0.85,
            x: 0,
            y: 0,
            rotation: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: "power4.out",
          },
          "-=0.3"
        );
      }

      // 3. Official Logo reveal with plasma laser energy glow
      if (logoWrapperRef.current) {
        tl.fromTo(
          logoWrapperRef.current,
          { opacity: 0, scale: 0.4, filter: "blur(20px)", y: 30 },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.6,
            ease: "back.out(1.8)",
          },
          "-=0.4"
        );
      }

      // 4. Subtitle BUILD • AUTOMATE • SCALE fade & slide up
      if (subtitleRef.current) {
        tl.fromTo(
          subtitleRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.2"
        );
      }

      // 5. Matrix Spark ignition red flash
      tl.to(containerRef.current, {
        backgroundColor: "#180204",
        duration: 0.15,
        yoyo: true,
        repeat: 1,
      });

      // 6. Cinematic pause before fade out
      tl.to({}, { duration: 0.9 });
    }, containerRef);

    return () => ctx.revert();
  }, [isSkipped, onComplete]);

  const handleSkip = () => {
    setIsSkipped(true);
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: onComplete,
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#0A0A0C] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* HALO Sci-Fi Tactical Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f28_1px,transparent_1px),linear-gradient(to_bottom,#1f1f28_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />

      {/* HUD Reticles & Radar Rings */}
      <div
        ref={hudRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-85"
      >
        <div className="w-[650px] h-[650px] rounded-full border border-[#F81020]/25 animate-[spin_25s_linear_infinite] absolute" />
        <div className="w-[500px] h-[500px] rounded-full border border-dashed border-[#2A2A31] animate-[spin_18s_linear_infinite_reverse] absolute" />
        <div className="w-[360px] h-[360px] rounded-full border border-[#F81020]/35 absolute" />
        <div className="absolute top-12 font-mono text-[11px] tracking-[0.35em] text-[#F81020]/80">
          SYS.SECURE // HALO_HUD_v4.2 // TRANSFORMERS_CORE_ACTIVE
        </div>
      </div>

      {/* Transformers Industrial Sliding Metal Plates */}
      <div ref={platesRef} className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="absolute w-96 h-20 bg-[#1a1a24] border border-[#2A2A31] transform -translate-x-44 -translate-y-32 shadow-[0_0_30px_rgba(248,16,32,0.3)] rounded-lg" />
        <div className="absolute w-80 h-16 bg-[#1f1f2b] border border-[#2A2A31] transform translate-x-48 -translate-y-24 shadow-[0_0_30px_rgba(248,16,32,0.3)] rounded-lg" />
        <div className="absolute w-[400px] h-20 bg-[#181822] border border-[#2A2A31] transform -translate-x-32 translate-y-36 shadow-[0_0_30px_rgba(248,16,32,0.3)] rounded-lg" />
        <div className="absolute w-72 h-16 bg-[#21212c] border border-[#2A2A31] transform translate-x-36 translate-y-28 shadow-[0_0_30px_rgba(248,16,32,0.3)] rounded-lg" />
      </div>

      {/* Main Cinematic Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* System Startup Terminal Text */}
        <div className="flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#F81020]/40 bg-[#0A0A0C]/90 backdrop-blur-md mb-8 shadow-[0_0_35px_rgba(248,16,32,0.4)]">
          <Terminal className="w-4 h-4 text-[#F81020] animate-pulse" />
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-[#F81020]">
            INITIALIZING THOTH OS // CORE ONLINE
          </span>
        </div>

        {/* Official Exact Logo with Plasma Laser Scan Effect */}
        <div
          ref={logoWrapperRef}
          className="relative group p-6 rounded-3xl bg-gradient-to-b from-[#1a1a24]/80 to-[#0A0A0C]/90 border border-[#F81020]/50 shadow-[0_0_60px_rgba(248,16,32,0.5)] backdrop-blur-xl mb-6"
        >
          {/* Glowing Red Plasma Laser Scanner overlay */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div className="absolute inset-x-0 h-2 bg-gradient-to-r from-transparent via-[#F81020] to-transparent animate-[pulse_1.5s_infinite] shadow-[0_0_20px_#F81020]" />
          </div>

          <Image
            src="/thoth-logo.png"
            alt="THOTH Official Logo"
            width={280}
            height={90}
            priority
            className="object-contain drop-shadow-[0_0_25px_rgba(248,16,32,0.8)] filter contrast-125"
          />
        </div>

        {/* Exact Subtitle Required */}
        <div
          ref={subtitleRef}
          className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#F81020]/15 border border-[#F81020]/40 text-sm md:text-base font-mono font-bold tracking-[0.3em] text-[#FFFFFF] shadow-[0_0_25px_rgba(248,16,32,0.3)]"
        >
          <Sparkles className="w-4 h-4 text-[#F81020] animate-spin" />
          <span>BUILD • AUTOMATE • SCALE</span>
          <Sparkles className="w-4 h-4 text-[#F81020]" />
        </div>
      </div>

      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute bottom-10 right-10 px-6 py-2.5 rounded-lg border border-[#2A2A31] bg-[#0A0A0C]/85 hover:bg-[#F81020]/25 text-[#F4F2EE] font-mono text-xs tracking-widest transition-all z-20 backdrop-blur-md shadow-lg"
      >
        [ SKIP INTRO ]
      </button>
    </div>
  );
}
