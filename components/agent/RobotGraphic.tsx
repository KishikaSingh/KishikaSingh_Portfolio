"use client";

import React from "react";

interface RobotGraphicProps {
  size?: number;
  isFloating?: boolean;
  isThinking?: boolean;
  isHappy?: boolean;
  onClick?: () => void;
  className?: string;
}

export function RobotGraphic({
  size = 120,
  isFloating = true,
  isThinking = false,
  isHappy = false,
  onClick,
  className = "",
}: RobotGraphicProps) {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label="KAI AI Robot"
      className={`relative select-none ${isFloating ? "animate-robot-float" : ""} ${
        onClick ? "cursor-pointer hover:scale-108 active:scale-95 transition-transform group" : ""
      } ${className}`}
      style={{ width: size, height: size * 1.15 }}
    >
      <style jsx>{`
        @keyframes robotFloat {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) rotate(1.5deg);
          }
        }
        .animate-robot-float {
          animation: robotFloat 4s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.85;
            filter: drop-shadow(0 0 14px rgba(251, 255, 40, 0.75));
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 22px rgba(76, 173, 255, 0.95));
          }
        }
        .robot-eye-glow {
          animation: pulseGlow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Ambient Backlight Aura */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cosmic-primary/25 via-cosmic-secondary/35 to-[#844CAD]/30 blur-xl -z-10 group-hover:opacity-100 transition-opacity" />

      {/* Robot SVG */}
      <svg
        viewBox="0 0 200 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl"
      >
        {/* Antenna */}
        <line x1="100" y1="36" x2="100" y2="14" stroke="#4CADFF" strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="12" r="7" fill="#FBFF28" className="robot-eye-glow" />

        {/* Head Shell */}
        <rect
          x="42"
          y="36"
          width="116"
          height="84"
          rx="26"
          fill="#141917"
          stroke="rgba(255, 255, 255, 0.18)"
          strokeWidth="3"
        />

        {/* Ear Audio Sensors */}
        <rect x="30" y="60" width="12" height="36" rx="6" fill="#1E2623" stroke="#4CADFF" strokeWidth="2" />
        <rect x="158" y="60" width="12" height="36" rx="6" fill="#1E2623" stroke="#4CADFF" strokeWidth="2" />

        {/* Face Visor Screen */}
        <rect
          x="54"
          y="48"
          width="92"
          height="60"
          rx="18"
          fill="#080C0A"
          stroke="#2A3530"
          strokeWidth="2"
        />

        {/* Robot Eyes */}
        <g className="robot-eye-glow">
          {isHappy ? (
            // Cute Happy Arc Eyes ^ ^
            <>
              <path d="M70 82 Q78 68 86 82" stroke="#FBFF28" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M114 82 Q122 68 130 82" stroke="#4CADFF" strokeWidth="4" strokeLinecap="round" fill="none" />
            </>
          ) : (
            // Standard Alert Glowing Eyes
            <>
              <ellipse cx="78" cy="78" rx="10" ry="13" fill="#FBFF28" />
              <circle cx="81" cy="75" r="4" fill="#080C0A" />

              <ellipse cx="122" cy="78" rx="10" ry="13" fill="#4CADFF" />
              <circle cx="125" cy="75" r="4" fill="#080C0A" />
            </>
          )}
        </g>

        {/* Mouth */}
        {isThinking ? (
          <path d="M84 94 Q100 88 116 94" stroke="#FBFF28" strokeWidth="3" strokeLinecap="round" />
        ) : isHappy ? (
          <path d="M84 92 Q100 106 116 92" stroke="#FBFF28" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M86 94 Q100 102 114 94" stroke="#4CADFF" strokeWidth="3" strokeLinecap="round" fill="none" />
        )}

        {/* Neck */}
        <rect x="88" y="120" width="24" height="12" rx="4" fill="#222C28" />

        {/* Torso / Body Chassis */}
        <rect
          x="50"
          y="132"
          width="100"
          height="76"
          rx="22"
          fill="#121715"
          stroke="rgba(255, 255, 255, 0.15)"
          strokeWidth="2.5"
        />

        {/* Chest Energy Core */}
        <circle cx="100" cy="168" r="16" fill="#090E0C" stroke="#FBFF28" strokeWidth="2" />
        <path d="M92 170 Q100 178 108 170" stroke="#FFC026" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Chest Status Bars */}
        <rect x="68" y="146" width="20" height="4" rx="2" fill="#4CADFF" />
        <rect x="112" y="146" width="20" height="4" rx="2" fill="#22C55E" />

        {/* Side Floating Arms */}
        <rect x="34" y="146" width="12" height="42" rx="6" fill="#1C2420" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <rect x="154" y="146" width="12" height="42" rx="6" fill="#1C2420" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

        {/* Bottom Hover Thruster Glow */}
        <ellipse cx="100" cy="216" rx="24" ry="5" fill="#4CADFF" opacity="0.7" />
      </svg>
    </div>
  );
}
