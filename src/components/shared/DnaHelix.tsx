"use client";

import { motion } from "framer-motion";

const DOT_COLORS = ["#4F7CFF", "#FFD93D", "#FF6B9D", "#6BCB77", "#9B5DE5", "#6C63FF"];

interface DnaHelixProps {
  className?: string;
  /** number of rungs on the ladder */
  rungs?: number;
  animated?: boolean;
}

/**
 * The WorkDNA signature motif: a friendly double-helix made of colored dots,
 * one per WorkDNA type, gently rotating like a strand of DNA.
 */
export default function DnaHelix({ className = "", rungs = 10, animated = true }: DnaHelixProps) {
  const width = 220;
  const height = 520;
  const amplitude = 70;
  const centerX = width / 2;

  const points = Array.from({ length: rungs }, (_, i) => {
    const t = i / (rungs - 1);
    const y = 20 + t * (height - 40);
    return { y, t };
  });

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {points.map(({ y, t }, i) => {
        const phase = t * Math.PI * 2.4;
        const xLeft = centerX - Math.sin(phase) * amplitude;
        const xRight = centerX + Math.sin(phase) * amplitude;
        const colorA = DOT_COLORS[i % DOT_COLORS.length];
        const colorB = DOT_COLORS[(i + 3) % DOT_COLORS.length];

        return (
          <g key={i}>
            <line
              x1={xLeft}
              y1={y}
              x2={xRight}
              y2={y}
              stroke="#E4E4F5"
              strokeWidth={2}
            />
            <motion.circle
              cx={xLeft}
              cy={y}
              r={8}
              fill={colorA}
              animate={
                animated
                  ? { cx: [xLeft, xRight, xLeft] }
                  : undefined
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
            <motion.circle
              cx={xRight}
              cy={y}
              r={8}
              fill={colorB}
              animate={
                animated
                  ? { cx: [xRight, xLeft, xRight] }
                  : undefined
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}
