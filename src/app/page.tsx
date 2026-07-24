"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useQuiz } from "@/hooks/useQuiz";
import LandingScreen from "@/components/landing/LandingScreen";
import IntroScreen from "@/components/landing/IntroScreen";
import QuizScreen from "@/components/quiz/QuizScreen";
import LoadingScreen from "@/components/loading/LoadingScreen";
import ResultScreen from "@/components/result/ResultScreen";

export default function Home() {
  const {
    phase,
    currentQuestion,
    totalQuestions,
    answers,
    resultType,
    goToIntro,
    goToLanding,
    startQuiz,
    selectAnswer,
    goBack,
    finishLoading,
    restart,
  } = useQuiz();

  return (
    <main className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {phase === "landing" && (
          <motion.div key="landing" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <LandingScreen onStart={goToIntro} />
          </motion.div>
        )}

        {phase === "intro" && (
          <motion.div key="intro" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <IntroScreen onContinue={startQuiz} onBack={goToLanding} />
          </motion.div>
        )}

        {phase === "quiz" && (
          <motion.div key="quiz" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <QuizScreen
              currentQuestion={currentQuestion}
              totalQuestions={totalQuestions}
              answers={answers}
              onSelect={selectAnswer}
              onBack={goBack}
            />
          </motion.div>
        )}

        {phase === "loading" && (
          <motion.div key="loading" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <LoadingScreen onDone={finishLoading} />
          </motion.div>
        )}

        {phase === "result" && (
          <motion.div key="result" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <ResultScreen resultType={resultType} onRestart={restart} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
