"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm font-bold text-[#9490AC]">
        <span>
          Pertanyaan {Math.min(current + 1, total)} dari {total}
        </span>
        <span>{percent}%</span>
      </div>
      <div className="h-4 w-full overflow-hidden rounded-full bg-[#EFEFF7]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-blue via-brand-purple to-brand-pink"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}
