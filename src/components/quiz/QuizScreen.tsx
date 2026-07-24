"use client";

import { AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { QUESTIONS } from "@/data/questions";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";
import { QuizAnswer } from "@/types";

interface QuizScreenProps {
  currentQuestion: number;
  totalQuestions: number;
  answers: QuizAnswer[];
  onSelect: (optionId: string) => void;
  onBack: () => void;
}

export default function QuizScreen({
  currentQuestion,
  totalQuestions,
  answers,
  onSelect,
  onBack,
}: QuizScreenProps) {
  const question = QUESTIONS[currentQuestion];
  const currentAnswer = answers.find((a) => a.questionId === question.id);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl">
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={onBack}
            disabled={currentQuestion === 0}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#6B6685] shadow-[0_2px_10px_rgba(43,38,64,0.06)] transition-opacity disabled:opacity-0"
            aria-label="Pertanyaan sebelumnya"
          >
            <ArrowLeft size={18} />
          </button>
          <ProgressBar current={currentQuestion} total={totalQuestions} />
        </div>

        <AnimatePresence mode="wait">
          <QuestionCard
            key={question.id}
            question={question}
            onSelect={onSelect}
            selectedOptionId={currentAnswer?.optionId}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
