"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DnaHelix from "@/components/shared/DnaHelix";

const MESSAGES = [
  "🧠 Membaca jawabanmu...",
  "☕ Menyeduh Work DNA-mu...",
  "✨ Menemukan kekuatanmu...",
  "🎉 Hampir selesai...",
];

interface LoadingScreenProps {
  onDone: () => void;
  durationPerMessage?: number;
}

export default function LoadingScreen({ onDone, durationPerMessage = 900 }: LoadingScreenProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= MESSAGES.length - 1) {
      const finalTimer = setTimeout(onDone, durationPerMessage + 200);
      return () => clearTimeout(finalTimer);
    }
    const timer = setTimeout(() => setIndex((i) => i + 1), durationPerMessage);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-10 px-6 py-16 text-center">
      <div className="h-40 w-24">
        <DnaHelix className="h-full w-full" rungs={6} />
      </div>

      <div className="h-10">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="font-display text-xl font-semibold text-[#2B2640] sm:text-2xl"
          >
            {MESSAGES[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex gap-2">
        {MESSAGES.map((_, i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full transition-colors"
            style={{ backgroundColor: i <= index ? "#4F7CFF" : "#E4E4F5" }}
          />
        ))}
      </div>
    </div>
  );
}
