"use client";

import React, { useRef, useCallback } from "react";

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
  maxTilt = 12,
  dataCursorText,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
    }

    requestRef.current = requestAnimationFrame(() => {
        if (!cardRef.current) return;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -((y - centerY) / centerY) * maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        cardRef.current.style.setProperty('--rx', `${rotateX}deg`);
        cardRef.current.style.setProperty('--ry', `${rotateY}deg`);
    });
  }, [maxTilt]);

  const handleMouseLeave = useCallback(() => {
    if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
    }
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rx', '0deg');
    cardRef.current.style.setProperty('--ry', '0deg');
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      data-cursor-text={dataCursorText}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transform-gpu will-change-transform transition-all duration-[150ms] ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(248,16,32,0.15)] ${className}`}
      style={{
        transform: 'perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(var(--tw-translate-y, 0px))',
        transformStyle: 'preserve-3d'
      }}
    >
      {/* Glare/Specular Highlight Effect */}
      <div
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-tr from-transparent via-[#F81020] to-transparent"
      />
      {children}
    </div>
  );
}
