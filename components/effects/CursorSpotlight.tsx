"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function CursorSpotlight() {
  const { reducedMotion } = useTheme();
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer devices (desktop mouse/trackpad)
    if (typeof window === "undefined") return;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer || reducedMotion) return;

    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });

        // Update root CSS variables for card flashlight/border glow
        document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
        document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);

        // Check if hovering interactive target
        const target = e.target as HTMLElement | null;
        if (target) {
          const interactive = target.closest("a, button, [role='button'], input, textarea, select");
          setIsPointer(!!interactive);
        }
      });
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion || !isVisible) return null;

  return (
    <>
      {/* Background Soft Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(48, 126, 192, 0.08), transparent 80%)`,
        }}
      />

      {/* Center Precision Cursor Dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-50 rounded-full transition-transform duration-75 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isPointer ? "8px" : "6px",
          height: isPointer ? "8px" : "6px",
          transform: "translate(-50%, -50%)",
          backgroundColor: isPointer ? "#BC92CD" : "#307EC0",
          boxShadow: "0 0 10px rgba(48, 126, 192, 0.8)",
        }}
      />

      {/* Trailing Outer Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-50 rounded-full border border-cosmic-glow/40 transition-all duration-200 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isPointer ? "42px" : "28px",
          height: isPointer ? "42px" : "28px",
          transform: "translate(-50%, -50%)",
          backgroundColor: isPointer ? "rgba(132, 76, 173, 0.15)" : "transparent",
        }}
      />
    </>
  );
}
