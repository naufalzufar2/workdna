"use client";

import { motion } from "framer-motion";
import Button from "@/components/shared/Button";
import DnaHelix from "@/components/shared/DnaHelix";
import { WORK_TYPES_LIST } from "@/data/workTypes";

interface LandingScreenProps {
  onStart: () => void;
}

export default function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16">
      {/* ambient helices */}
      <div className="pointer-events-none absolute -left-16 top-0 hidden h-full opacity-70 md:block">
        <DnaHelix className="h-full w-[220px]" rungs={9} />
      </div>
      <div className="pointer-events-none absolute -right-16 top-0 hidden h-full opacity-70 md:block">
        <DnaHelix className="h-full w-[220px]" rungs={9} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex max-w-xl flex-col items-center text-center"
      >
        <motion.span
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.1, type: "spring", bounce: 0.5 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-blue-soft px-4 py-1.5 text-sm font-bold text-brand-blue"
        >
          ✨ Refleksi gaya kerja, 3 menit aja
        </motion.span>

        <h1 className="font-display text-4xl font-semibold leading-tight text-[#2B2640] sm:text-5xl md:text-6xl">
          🧠 Apa{" "}
          <span className="bg-gradient-to-r from-brand-blue via-brand-purple to-brand-pink bg-clip-text text-transparent">
            Work DNA
          </span>{" "}
          Kamu?
        </h1>

        <p className="mt-6 max-w-md text-lg text-[#5C5677] sm:text-xl">
          Temukan gaya kerja alami kamu hanya dalam 3 menit.
        </p>

        <div className="mt-10">
          <Button onClick={onStart} className="text-xl">
            Mulai Kuis 🚀
          </Button>
        </div>

        <p className="mt-6 max-w-sm text-sm text-[#9490AC]">
          Ini bukan tes psikologi. Ini cuma refleksi yang seru.
        </p>
      </motion.div>

      {/* type chips preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-10 mt-16 flex max-w-2xl flex-wrap items-center justify-center gap-3"
      >
        {WORK_TYPES_LIST.map((type, i) => (
          <motion.div
            key={type.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.07, type: "spring", bounce: 0.5 }}
            whileHover={{ y: -4, scale: 1.05 }}
            style={{ backgroundColor: type.colorSoft, color: type.color }}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold"
          >
            <span className="text-base">{type.emoji}</span>
            {type.name}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
