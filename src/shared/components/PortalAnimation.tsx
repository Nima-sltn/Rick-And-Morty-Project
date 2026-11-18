import React from "react";
import { motion } from "framer-motion";
import { sound } from "../utils/sound.utils";

interface PortalAnimationProps {
  size?: number;
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}

export const PortalAnimation: React.FC<PortalAnimationProps> = ({
  size = 120,
  interactive = true,
  className = "",
  onClick,
}) => {
  const handleClick = () => {
    sound.playPortalSound();
    onClick?.();
  };

  return (
    <div
      className={`relative flex items-center justify-center select-none ${
        interactive ? "cursor-pointer" : ""
      } ${className}`}
      style={{ width: size, height: size }}
      onClick={interactive ? handleClick : undefined}
      title={interactive ? "Click to open interdimensional portal!" : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={(e) => {
        if (interactive && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label="Interdimensional portal">
      {/* Outer green energy glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-full blur-xl bg-gradient-to-r from-green-500 via-emerald-400 to-lime-400 opacity-70"
      />

      {/* Rotating swirling vortex layer 1 */}
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
        <defs>
          <radialGradient id="portalGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d2f974" stopOpacity="1" />
            <stop offset="40%" stopColor="#55c93c" stopOpacity="0.85" />
            <stop offset="75%" stopColor="#1a6d2b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0d3d19" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill="url(#portalGrad)" />
      </motion.svg>

      {/* Counter-rotating spiral tentacles */}
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}>
        <path
          d="M 50,50 Q 75,25 50,5 A 45,45 0 0 1 95,50 Q 75,75 50,50 Z"
          fill="#39ff14"
          opacity="0.35"
        />
        <path
          d="M 50,50 Q 25,75 50,95 A 45,45 0 0 1 5,50 Q 25,25 50,50 Z"
          fill="#97ce4c"
          opacity="0.35"
        />
      </motion.svg>

      {/* Pulsing Core */}
      <motion.div
        animate={{ scale: [0.85, 1.05, 0.85] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-1/3 h-1/3 rounded-full bg-yellow-200/90 shadow-[0_0_20px_#39ff14] flex items-center justify-center text-xs font-bold text-green-950">
        🌀
      </motion.div>
    </div>
  );
};
