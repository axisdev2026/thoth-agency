"use client";

import React from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
  dataCursorText?: string;
}

export function TiltCard({
  children,
  className = "",
  onClick,
  maxTilt = 15,
  dataCursorText,
}: TiltCardProps) {
  return (
    <div
      onClick={onClick}
      data-cursor-text={dataCursorText}
      className={`relative transform-gpu transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(248,16,32,0.15)] ${className}`}
    >
      {/* Glare/Specular Highlight Effect - simplified for pure CSS */}
      <div
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-tr from-transparent via-[#F81020] to-transparent"
      />
      {children}
    </div>
  );
}
