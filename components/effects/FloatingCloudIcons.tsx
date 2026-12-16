"use client";

import React from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface FloatingIcon {
  id: number;
  label: string;
  left: string;
  duration: number;
  delay: number;
  size: number;
  svg: React.ReactNode;
}

export function FloatingCloudIcons() {
  const { reducedMotion } = useTheme();

  if (reducedMotion) return null;

  const icons: FloatingIcon[] = [
    {
      id: 1,
      label: "Docker",
      left: "8%",
      duration: 18,
      delay: 0,
      size: 26,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-cosmic-secondary">
          <path d="M4 14h16c0 3.3-2.7 6-6 6H8c-3.3 0-6-2.7-6-6v-1c0-.6.4-1 1-1h1zm1-3h3v3H5v-3zm4 0h3v3H9v-3zm4 0h3v3h-3v-3zm-4-4h3v3H9V7zm4 0h3v3h-3V7z" />
        </svg>
      ),
    },
    {
      id: 2,
      label: "Kubernetes",
      left: "24%",
      duration: 22,
      delay: 4,
      size: 28,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-cosmic-primary">
          <path d="M12 2l7 4v8l-7 4-7-4V6l7-4zm0 4l4 2.5v5L12 16l-4-2.5v-5L12 6z" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      ),
    },
    {
      id: 3,
      label: "AWS Cloud",
      left: "48%",
      duration: 20,
      delay: 2,
      size: 32,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-[#FFC026]">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      ),
    },
    {
      id: 4,
      label: "Terraform",
      left: "72%",
      duration: 24,
      delay: 6,
      size: 24,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-[#844CAD]">
          <path d="M3 3h5v7H3V3zm6 4h5v7H9V7zm6-4h5v7h-5V3zm0 8h5v7h-5v-7z" />
        </svg>
      ),
    },
    {
      id: 5,
      label: "Python",
      left: "88%",
      duration: 19,
      delay: 8,
      size: 26,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-cosmic-primary">
          <path d="M12 2c4 0 5 1 5 4v2H9c-2 0-3 1-3 3v2H4c-3 0-4-1-4-4s1-7 5-7h7zm0 20c-4 0-5-1-5-4v-2h8c2 0 3-1 3-3v-2h2c3 0 4 1 4 4s-1 7-5 7h-7z" />
          <circle cx="9" cy="5" r="1" fill="currentColor" />
          <circle cx="15" cy="19" r="1" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      <style jsx>{`
        @keyframes driftUpward {
          0% {
            transform: translateY(105vh) rotate(0deg) scale(0.9);
            opacity: 0;
          }
          15% {
            opacity: 0.35;
          }
          85% {
            opacity: 0.35;
          }
          100% {
            transform: translateY(-15vh) rotate(30deg) scale(1.05);
            opacity: 0;
          }
        }
      `}</style>

      {icons.map((item) => (
        <div
          key={item.id}
          className="absolute flex items-center justify-center p-2 rounded-2xl bg-white/3 border border-white/5 backdrop-blur-xs"
          style={{
            left: item.left,
            bottom: "-60px",
            width: item.size + 20,
            height: item.size + 20,
            animation: `driftUpward ${item.duration}s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.svg}
        </div>
      ))}
    </div>
  );
}
