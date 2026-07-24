"use client";

import { motion } from "framer-motion";
import { Users, Sparkles, Clock3, ArrowRight } from "lucide-react";
import Button from "@/components/shared/Button";

interface IntroScreenProps {
  onContinue: () => void;
  onBack: () => void;
}

const POINTS = [
  {
    icon: Users,
    color: "#4F7CFF",
    bg: "#EAF0FF",
    title: "Ini soal caramu bekerja secara alami",
    body: "Bukan soal jabatan, bukan skor tes — cuma insting yang kamu andalkan saat sebuah proyek dimulai.",
  },
  {
    icon: Sparkles,
    color: "#FF6B9D",
    bg: "#FFEEF4",
    title: "12 skenario singkat, tanpa jawaban benar-salah",
    body: "Pilih aja yang paling kerasa seperti kamu. Nggak ada jawaban yang salah di sini.",
  },
  {
    icon: Clock3,
    color: "#6BCB77",
    bg: "#EDFBEF",
    title: "Sekitar 3 menit, satu hasil yang bisa dibagikan",
    body: "Kamu bakal dapat kartu hasil yang seru, lengkap dengan kekuatanmu dan cara kolaborasi bareng AI.",
  },
];

export default function IntroScreen({ onContinue, onBack }: IntroScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <h2 className="font-display text-center text-3xl font-semibold text-[#2B2640] sm:text-4xl">
          Sebelum mulai...
        </h2>
        <p className="mt-3 text-center text-[#5C5677]">
          Sedikit info soal apa sebenarnya ini.
        </p>

        <div className="mt-10 flex flex-col gap-4">
          {POINTS.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
              className="flex items-start gap-4 rounded-3xl bg-white p-5 shadow-[0_4px_20px_rgba(43,38,64,0.06)]"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: point.bg }}
              >
                <point.icon size={22} color={point.color} strokeWidth={2.4} />
              </div>
              <div>
                <p className="font-display font-semibold text-[#2B2640]">{point.title}</p>
                <p className="mt-1 text-sm text-[#6B6685]">{point.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <Button onClick={onContinue} className="w-full sm:w-auto">
            Yuk mulai <ArrowRight size={20} />
          </Button>
          <button
            onClick={onBack}
            className="text-sm font-semibold text-[#9490AC] hover:text-[#6B6685]"
          >
            Kembali
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
