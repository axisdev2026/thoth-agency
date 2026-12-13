"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const [cursorText, setCursorText] = useState<string>("");
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);

    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3.out" });

    const xFollowerTo = gsap.quickTo(follower, "x", { duration: 0.35, ease: "power3.out" });
    const yFollowerTo = gsap.quickTo(follower, "y", { duration: 0.35, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
      xFollowerTo(e.clientX);
      yFollowerTo(e.clientY);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const hoverable = target.closest(
        "a, button, [data-cursor], input, select, textarea, .group"
      );

      if (hoverable) {
        setIsHovered(true);
        const textAttr = hoverable.getAttribute("data-cursor-text");
        if (textAttr) {
          setCursorText(textAttr);
        } else if (hoverable.closest("#portafolio")) {
          setCursorText("VER");
        } else {
          setCursorText("");
        }
      }
    };

    const handleOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const hoverable = target.closest(
        "a, button, [data-cursor], input, select, textarea, .group"
      );

      if (hoverable) {
        setIsHovered(false);
        setCursorText("");
      }
    };

    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, []);

  if (!isMounted || isTouchDevice) {
    return null;
  }

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Inner Dot Cursor */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F81020] transition-transform duration-150 ${
          isClicking ? "scale-50" : isHovered ? "scale-0" : "scale-100"
        } w-2.5 h-2.5 shadow-[0_0_10px_#F81020]`}
      />

      {/* Outer Follower Circle */}
      <div
        ref={followerRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F81020]/60 backdrop-blur-[1px] flex items-center justify-center transition-all duration-300 ease-out ${
          isHovered
            ? cursorText
              ? "w-20 h-20 bg-[#F81020]/90 border-[#F81020] text-white shadow-[0_0_35px_rgba(248,16,32,0.6)] scale-100"
              : "w-14 h-14 bg-[#F81020]/20 border-[#F81020] scale-110 shadow-[0_0_20px_rgba(248,16,32,0.3)]"
            : "w-9 h-9 bg-transparent border-[#F81020]/40 scale-100"
        } ${isClicking ? "scale-90" : ""}`}
      >
        <span
          ref={textRef}
          className={`text-[10px] font-black tracking-widest uppercase transition-opacity duration-200 ${
            cursorText ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          {cursorText}
        </span>
      </div>
    </div>
  );
}
