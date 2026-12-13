"use client";

import React, { useEffect, useRef } from "react";

interface LiquidScreenPreviewProps {
  category: string;
  badge: string;
  name: string;
  image?: string;
}

export function LiquidScreenPreview({
  category,
  badge,
  name,
  image,
}: LiquidScreenPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * 2;
      canvas.height = rect.height * 2;
    };
    updateSize();

    // IntersectionObserver to pause rendering when not visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisibleRef.current) return; // Skip rendering if not visible

      time += 0.03;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Subtle futuristic particle/wave overlay
      ctx.fillStyle = "rgba(10, 10, 12, 0.4)";
      ctx.fillRect(0, 0, w, h);

      if (category === "fitness") {
        const cx = w * 0.5;
        const cy = h * 0.45;
        const radius = Math.min(w, h) * 0.26;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + (Math.sin(time) + 1) * Math.PI * 0.85);
        ctx.strokeStyle = "#F81020";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.stroke();
      } else if (category === "salud") {
        ctx.beginPath();
        ctx.strokeStyle = "#F81020";
        ctx.lineWidth = 2.5;
        const startY = h * 0.45;
        for (let x = 0; x < w; x += 4) {
          const normX = x / w;
          const wave = Math.sin(normX * 18 + time * 4) * Math.exp(-Math.pow((normX * 18 + time * 4) % (Math.PI * 2) - Math.PI, 2)) * 40;
          const y = startY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (category === "ia") {
        const cx = w * 0.5;
        const cy = h * 0.45;
        const pulse = Math.sin(time * 3) * 12 + 35;
        const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, pulse);
        glow.addColorStop(0, "rgba(248, 16, 32, 0.9)");
        glow.addColorStop(1, "rgba(248, 16, 32, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Dynamic futuristic lines
        ctx.beginPath();
        ctx.strokeStyle = "rgba(248, 16, 32, 0.4)";
        ctx.lineWidth = 2;
        ctx.moveTo(w * 0.1, h * 0.5 + Math.sin(time) * 20);
        ctx.lineTo(w * 0.9, h * 0.5 + Math.cos(time) * 20);
        ctx.stroke();
      }
    };

    render();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [category]);

  return (
    <div ref={containerRef} className="relative w-full h-48 rounded-xl overflow-hidden border border-[#2A2A31] bg-[#0A0A0C] group-hover:border-[#F81020]/60 transition-colors shadow-inner">
      {/* High-fidelity Unsplash Mobile UI Mockup Image */}
      {image && (
        <img
          src={image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700 filter saturate-125"
        />
      )}

      {/* Immersive Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/50 to-transparent" />

      {/* Canvas Interactive Overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-80"
      />

      <div className="absolute inset-0 p-3.5 flex flex-col justify-between z-10 pointer-events-none">
        {/* Top Zee Palm Tags */}
        <div className="flex items-center justify-between text-[10px] font-mono">
          <div className="flex items-center gap-1.5 bg-[#0A0A0C]/85 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F81020] animate-pulse" />
            <span className="font-bold">Pixel-perfect</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="bg-[#2A2A31]/90 backdrop-blur-md text-[#FFFFFF] font-bold px-2 py-0.5 rounded-md border border-white/10">
              Animated
            </span>
            <span className="bg-[#F81020] text-[#FFFFFF] font-black px-2 py-0.5 rounded-md shadow-[0_0_12px_rgba(248,16,32,0.8)]">
              {badge}
            </span>
          </div>
        </div>

        {/* Bottom App Info Widget */}
        <div className="bg-[#0A0A0C]/90 backdrop-blur-xl border border-white/20 rounded-xl p-2.5 shadow-2xl flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#F81020]/25 border border-[#F81020]/60 flex items-center justify-center font-bold text-[#F81020] text-xs shadow-[0_0_10px_rgba(248,16,32,0.4)]">
              ⚡
            </div>
            <div>
              <div className="text-xs font-black text-[#FFFFFF] truncate max-w-[140px]">
                {name}
              </div>
              <div className="text-[10px] text-white/70 truncate max-w-[140px]">
                {badge} • Full source
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-[#FFFFFF] bg-[#F81020] px-2 py-1 rounded-md shadow-[0_0_10px_rgba(248,16,32,0.5)]">
              UI 3D
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
