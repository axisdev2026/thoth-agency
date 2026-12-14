"use client";

import React from "react";
import { LiquidScreenPreview } from "./LiquidScreenPreview";

interface Device3DMockupProps {
  category: string;
  badge: string;
  name: string;
  image?: string;
}

export function Device3DMockup({ category, badge, name, image }: Device3DMockupProps) {
  return (
    <div
      className="relative w-full rounded-2xl bg-black/20 backdrop-blur-md p-2.5 border border-[#2A2A31] group-hover:border-[#F81020]/60 shadow-[0_20px_40px_rgba(0,0,0,0.9),0_0_25px_rgba(248,16,32,0.15)] transition-all duration-300"
      style={{
        transform: "translateZ(25px)",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Device Top Speaker Notch / Dynamic Island */}
      <div className="flex items-center justify-center pb-2">
        <div className="w-16 h-1.5 bg-[#2A2A31] group-hover:bg-[#F81020]/50 rounded-full transition-colors" />
      </div>

      {/* Embedded Liquid Animated Screen with High-res UI Image */}
      <LiquidScreenPreview category={category} badge={badge} name={name} image={image} />

      {/* Glass Specular Reflection Highlight */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
