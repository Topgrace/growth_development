import { useState, useCallback, useMemo } from "react";
import type { QuizItem, QuizMode, QuizAnswer } from "@/types/quiz";
import { quizData } from "@/data/quizData";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function useQuiz() {
  const [mode, setMode] = useState<QuizMode>("start");
  const [questions, setQuestions] = useState<QuizItem[]>(quizData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [shuffleEnabled, setShuffle] = useState(false);

  const currentQuestion = questions[currentIndex] ?? null;
  const totalQuestions = questions.length;
  const progress = totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;

  const score = useMemo(
    () => answers.filter((a) => a.isCorrect).length,
    [answers]
  );

  const wrongAnswers = useMemo(
    () => answers.filter((a) => !a.isCorrect),
    [answers]
  );

  const startQuiz = useCallback(
    (options?: { shuffle?: boolean; reviewOnly?: boolean }) => {
      const shuffle = options?.shuffle ?? shuffleEnabled;
      const reviewOnly = options?.reviewOnly ?? false;

      let items: QuizItem[];
      if (reviewOnly && wrongAnswers.length > 0) {
        items = wrongAnswers.map(
          (wa) => quizData.find((q) => q.id === wa.questionId)!
        );
      } else {
        items = [...quizData];
      }

      if (shuffle) {
        items = shuffleArray(items);
      }

      setQuestions(items);
      setCurrentIndex(0);
      setAnswers([]);
      setIsAnswered(false);
      setMode("quiz");
      setShuffle(shuffle);
    },
    [shuffleEnabled, wrongAnswers]
  );

  const submitAnswer = useCallback(
    (userAnswer: string) => {
      if (!currentQuestion || isAnswered) return;

      const isCorrect =
        userAnswer.trim().replace(/\s+/g, "") ===
        currentQuestion.answer.trim().replace(/\s+/g, "");

      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          userAnswer,
          isCorrect,
        },
      ]);
      setIsAnswered(true);
    },
    [currentQuestion, isAnswered]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsAnswered(false);
    } else {
      setMode("result");
    }
  }, [currentIndex, totalQuestions]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      const prevAnswer = answers[currentIndex - 1];
      setIsAnswered(!!prevAnswer);
    }
  }, [currentIndex, answers]);

  const goToStart = useCallback(() => {
    setMode("start");
    setCurrentIndex(0);
    setAnswers([]);
    setIsAnswered(false);
  }, []);

  const goToReview = useCallback(() => {
    setMode("review");
  }, []);

  return {
    mode,
    currentQuestion,
    currentIndex,
    totalQuestions,
    progress,
    answers,
    score,
    wrongAnswers,
    isAnswered,
    shuffleEnabled,
    startQuiz,
    submitAnswer,
    nextQuestion,
    prevQuestion,
    goToStart,
    goToReview,
  };
}
