"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, RotateCcw, TrendingUp, Sparkles, Bot, Users2 } from "lucide-react";
import Confetti from "@/components/shared/Confetti";
import Button from "@/components/shared/Button";
import ShareCard from "./ShareCard";
import { WORK_TYPES } from "@/data/workTypes";
import { downloadNodeAsPng } from "@/lib/downloadImage";
import { WorkTypeId } from "@/types";

interface ResultScreenProps {
  resultType: WorkTypeId;
  onRestart: () => void;
}

export default function ResultScreen({ resultType, onRestart }: ResultScreenProps) {
  const type = WORK_TYPES[resultType];
  const [showConfetti, setShowConfetti] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const shareCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = async () => {
    if (!shareCardRef.current) return;
    setDownloading(true);
    try {
      await downloadNodeAsPng(shareCardRef.current, `workdna-${type.id}.png`);
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center px-6 py-16">
      {showConfetti && <Confetti />}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Hero card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.4, duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] p-10 text-center shadow-[0_20px_60px_rgba(43,38,64,0.12)] sm:p-14"
          style={{ backgroundColor: type.colorSoft }}
        >
          <p className="font-display text-sm font-bold uppercase tracking-widest" style={{ color: type.color }}>
            Work DNA Kamu Adalah
          </p>
          <motion.div
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.6 }}
            className="mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-[2rem] text-6xl shadow-lg"
            style={{ backgroundColor: type.color }}
          >
            {type.emoji}
          </motion.div>
          <h1 className="font-display mt-6 text-4xl font-bold text-[#2B2640] sm:text-5xl">
            {type.name}
          </h1>
          <p className="mt-3 text-lg font-medium" style={{ color: type.color }}>
            {type.tagline}
          </p>
          <p className="mx-auto mt-6 max-w-md text-[#5C5677]">{type.description}</p>
        </motion.div>

        {/* Detail sections */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <DetailCard
            icon={<TrendingUp size={20} color={type.color} />}
            iconBg={type.colorSoft}
            title="Kekuatan"
            items={type.strengths}
          />
          <DetailCard
            icon={<Sparkles size={20} color={type.color} />}
            iconBg={type.colorSoft}
            title="Area buat Berkembang"
            items={type.growthAreas}
          />
          <DetailCard
            icon={<Bot size={20} color={type.color} />}
            iconBg={type.colorSoft}
            title="Tips Kolaborasi dengan AI"
            items={type.aiTips}
          />
          <DetailCard
            icon={<Users2 size={20} color={type.color} />}
            iconBg={type.colorSoft}
            title="Rekan Tim Ideal"
            items={type.idealTeammates.map(
              (id) => `${WORK_TYPES[id].emoji} ${WORK_TYPES[id].name}`
            )}
          />
        </div>

        {/* Fun ending */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center text-lg font-semibold text-[#2B2640]"
        >
          {type.funEnding}
        </motion.p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button onClick={handleDownload} disabled={downloading}>
            <Download size={20} />
            {downloading ? "Menyiapkan gambar..." : "Unduh Kartu Hasil"}
          </Button>
          <Button variant="secondary" onClick={onRestart}>
            <RotateCcw size={18} />
            Ulangi Kuis
          </Button>
        </div>
      </motion.div>

      {/* off-screen share card used for image capture */}
      <div className="pointer-events-none fixed left-0 top-0 -z-50 opacity-0" aria-hidden="true">
        <ShareCard ref={shareCardRef} type={type} />
      </div>
    </div>
  );
}

function DetailCard({
  icon,
  iconBg,
  title,
  items,
}: {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_4px_20px_rgba(43,38,64,0.06)]">
      <div className="flex items-center gap-3">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl"
          style={{ backgroundColor: iconBg }}
        >
          {icon}
        </div>
        <h3 className="font-display font-semibold text-[#2B2640]">{title}</h3>
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-[#5C5677]">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8D6E8]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
