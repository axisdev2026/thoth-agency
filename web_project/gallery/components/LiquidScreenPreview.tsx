"use client";

import React from "react";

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
  return (
    <div className="relative w-full h-48 rounded-xl overflow-hidden border border-[#2A2A31] bg-[#0A0A0C] group-hover:border-[#F81020]/60 transition-colors shadow-inner">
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

      {/* CSS Animated Background instead of Canvas */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#F81020]/20 via-transparent to-transparent group-hover:opacity-60 transition-opacity duration-700" />

      <div className="absolute inset-0 p-3.5 flex flex-col justify-between z-10 pointer-events-none">
        {/* Top Zee Palm Tags */}
        <div className="flex items-center justify-between text-[10px] font-mono">
          <div className="flex items-center gap-1.5 bg-[#111113] px-2.5 py-1 rounded-full border border-white/10 text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F81020] animate-pulse" />
            <span className="font-bold">Pixel-perfect</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="bg-[#2A2A31] text-[#FFFFFF] font-bold px-2 py-0.5 rounded-md border border-white/10">
              Animated
            </span>
            <span className="bg-[#F81020] text-[#FFFFFF] font-black px-2 py-0.5 rounded-md shadow-[0_0_12px_rgba(248,16,32,0.8)]">
              {badge}
            </span>
          </div>
        </div>

        {/* Bottom App Info Widget */}
        <div className="bg-[#111113] border border-white/10 rounded-xl p-2.5 shadow-2xl flex items-center justify-between">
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
