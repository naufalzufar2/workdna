"use client";

import { motion } from "framer-motion";
import { Question } from "@/types";

const OPTION_ACCENTS = ["#4F7CFF", "#FF6B9D", "#6BCB77", "#9B5DE5"];
const OPTION_ACCENTS_SOFT = ["#EAF0FF", "#FFEEF4", "#EDFBEF", "#F4ECFD"];

interface QuestionCardProps {
  question: Question;
  onSelect: (optionId: string) => void;
  selectedOptionId?: string;
}

export default function QuestionCard({ question, onSelect, selectedOptionId }: QuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      <h2 className="font-display text-center text-2xl font-semibold leading-snug text-[#2B2640] sm:text-3xl">
        {question.prompt}
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {question.options.map((option, i) => {
          const isSelected = selectedOptionId === option.id;
          return (
            <motion.button
              key={option.id}
              onClick={() => onSelect(option.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i, duration: 0.35 }}
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              style={{
                backgroundColor: isSelected ? OPTION_ACCENTS_SOFT[i % 4] : "white",
                borderColor: isSelected ? OPTION_ACCENTS[i % 4] : "#EFEFF7",
              }}
              className="flex min-h-[92px] items-center rounded-3xl border-2 p-5 text-left shadow-[0_4px_16px_rgba(43,38,64,0.05)] transition-colors"
            >
              <span
                className="mr-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: OPTION_ACCENTS[i % 4] }}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="font-semibold text-[#2B2640]">{option.label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
