"use client";

import { useCallback, useMemo, useState } from "react";
import { QUESTIONS } from "@/data/questions";
import { calculateScores, getTopType } from "@/lib/scoring";
import { AppPhase, QuizAnswer, WorkTypeId } from "@/types";

const STORAGE_KEY = "workdna:last-result";

export function useQuiz() {
  const [phase, setPhase] = useState<AppPhase>("landing");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const totalQuestions = QUESTIONS.length;

  const goToIntro = useCallback(() => setPhase("intro"), []);
  const goToLanding = useCallback(() => setPhase("landing"), []);

  const startQuiz = useCallback(() => {
    setAnswers([]);
    setCurrentQuestion(0);
    setPhase("quiz");
  }, []);

  const selectAnswer = useCallback(
    (optionId: string) => {
      const question = QUESTIONS[currentQuestion];
      const newAnswer: QuizAnswer = { questionId: question.id, optionId };

      setAnswers((prev) => {
        const withoutCurrent = prev.filter((a) => a.questionId !== question.id);
        return [...withoutCurrent, newAnswer];
      });

      // small delay handled by caller for animation; here we just advance state
      if (currentQuestion + 1 < totalQuestions) {
        setCurrentQuestion((prev) => prev + 1);
      } else {
        setPhase("loading");
      }
    },
    [currentQuestion, totalQuestions]
  );

  const goBack = useCallback(() => {
    setCurrentQuestion((prev) => Math.max(0, prev - 1));
  }, []);

  const finishLoading = useCallback(() => {
    const scores = calculateScores(answers);
    const topType = getTopType(scores);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ scores, topType, ts: Date.now() })
      );
    } catch {
      // localStorage unavailable — safe to ignore, nothing persists
    }
    setPhase("result");
  }, [answers]);

  const restart = useCallback(() => {
    setAnswers([]);
    setCurrentQuestion(0);
    setPhase("landing");
  }, []);

  const scores = useMemo(() => calculateScores(answers), [answers]);
  const resultType: WorkTypeId = useMemo(() => getTopType(scores), [scores]);

  return {
    phase,
    setPhase,
    currentQuestion,
    totalQuestions,
    answers,
    scores,
    resultType,
    goToIntro,
    goToLanding,
    startQuiz,
    selectAnswer,
    goBack,
    finishLoading,
    restart,
  };
}
