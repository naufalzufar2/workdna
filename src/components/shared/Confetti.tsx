"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#4F7CFF", "#FFD93D", "#FF6B9D", "#6BCB77", "#9B5DE5"];
const SHAPES = ["circle", "square"] as const;

interface Piece {
  id: number;
  x: number;
  color: string;
  shape: (typeof SHAPES)[number];
  size: number;
  delay: number;
  duration: number;
  rotate: number;
}

export default function Confetti({ count = 60 }: { count?: number }) {
  const pieces = useMemo<Piece[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: COLORS[i % COLORS.length],
        shape: SHAPES[i % SHAPES.length],
        size: 6 + Math.random() * 8,
        delay: Math.random() * 0.4,
        duration: 2.2 + Math.random() * 1.4,
        rotate: Math.random() * 360,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -40, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
          style={{
            position: "absolute",
            top: 0,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.shape === "circle" ? "50%" : "3px",
          }}
        />
      ))}
    </div>
  );
}
