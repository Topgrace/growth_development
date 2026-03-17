"use client";

import { useState, useEffect } from "react";
import { useQuiz } from "@/hooks/useQuiz";
import { LandingPage } from "@/components/LandingPage";
import { StartScreen } from "@/components/StartScreen";
import { Header } from "@/components/Header";
import { QuizCard } from "@/components/QuizCard";
import { ResultScreen } from "@/components/ResultScreen";
import { ReviewScreen } from "@/components/ReviewScreen";

export function QuizApp() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("darkMode") === "true";
    setDarkMode(stored);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  const quiz = useQuiz();

  const toggleDark = () => setDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {quiz.mode === "landing" && (
        <LandingPage
          onSelectChapter={quiz.selectChapter}
          darkMode={darkMode}
          onToggleDark={toggleDark}
        />
      )}

      {quiz.mode === "start" && (
        <StartScreen
          chapterTitle={quiz.currentChapter?.title ?? ""}
          totalQuestions={quiz.totalQuestions}
          hasWrongAnswers={quiz.wrongAnswers.length > 0}
          onStart={quiz.startQuiz}
          onReview={quiz.goToReview}
          onGoBack={quiz.goToLanding}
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
            currentAnswer={quiz.currentAnswer}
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
          onGoHome={quiz.goToLanding}
          onReview={quiz.goToReview}
        />
      )}

      {quiz.mode === "review" && quiz.currentChapter && (
        <ReviewScreen
          items={quiz.currentChapter.data}
          chapterTitle={quiz.currentChapter.title}
          onGoBack={quiz.goToStart}
        />
      )}
    </div>
  );
}
