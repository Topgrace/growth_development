"use client";

import { useState, useEffect } from "react";
import { useQuiz } from "@/hooks/useQuiz";
import { StartScreen } from "@/components/StartScreen";
import { Header } from "@/components/Header";
import { QuizCard } from "@/components/QuizCard";
import { ResultScreen } from "@/components/ResultScreen";
import { ReviewScreen } from "@/components/ReviewScreen";

export function QuizApp() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("darkMode") === "true";
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  const quiz = useQuiz();

  const toggleDark = () => setDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {quiz.mode === "start" && (
        <StartScreen
          totalQuestions={quiz.totalQuestions}
          hasWrongAnswers={quiz.wrongAnswers.length > 0}
          onStart={quiz.startQuiz}
          onReview={quiz.goToReview}
          darkMode={darkMode}
          onToggleDark={toggleDark}
        />
      )}

      {quiz.mode === "quiz" && quiz.currentQuestion && (
        <>
          <Header
            currentIndex={quiz.currentIndex}
            totalQuestions={quiz.totalQuestions}
            progress={quiz.progress}
            darkMode={darkMode}
            onToggleDark={toggleDark}
          />
          <QuizCard
            question={quiz.currentQuestion}
            currentIndex={quiz.currentIndex}
            totalQuestions={quiz.totalQuestions}
            isAnswered={quiz.isAnswered}
            currentAnswer={quiz.answers[quiz.currentIndex]}
            onSubmitAnswer={quiz.submitAnswer}
            onNext={quiz.nextQuestion}
            onPrev={quiz.prevQuestion}
          />
        </>
      )}

      {quiz.mode === "result" && (
        <ResultScreen
          score={quiz.score}
          totalQuestions={quiz.totalQuestions}
          answers={quiz.answers}
          onRestart={() => quiz.startQuiz()}
          onRetryWrong={() => quiz.startQuiz({ reviewOnly: true })}
          onGoHome={quiz.goToStart}
          onReview={quiz.goToReview}
        />
      )}

      {quiz.mode === "review" && <ReviewScreen onGoBack={quiz.goToStart} />}
    </div>
  );
}
