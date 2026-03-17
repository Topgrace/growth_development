import { useState, useCallback, useMemo } from "react";
import type { QuizItem, QuizMode, QuizAnswer, ChapterInfo } from "@/types/quiz";
import { chapters } from "@/data/quizData";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function useQuiz() {
  const [mode, setMode] = useState<QuizMode>("landing");
  const [currentChapter, setCurrentChapter] = useState<ChapterInfo | null>(null);
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  // key: question index, value: answer
  const [answerMap, setAnswerMap] = useState<Record<number, QuizAnswer>>({});
  const [shuffleEnabled, setShuffle] = useState(false);

  const currentQuestion = questions[currentIndex] ?? null;
  const totalQuestions = questions.length;
  const progress = totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;

  const currentAnswer = answerMap[currentIndex];
  const isAnswered = !!currentAnswer;

  const answers = useMemo(
    () => Object.values(answerMap),
    [answerMap]
  );

  const score = useMemo(
    () => answers.filter((a) => a.isCorrect).length,
    [answers]
  );

  const wrongAnswers = useMemo(
    () => answers.filter((a) => !a.isCorrect),
    [answers]
  );

  const selectChapter = useCallback((chapterId: string) => {
    const chapter = chapters.find((c) => c.id === chapterId);
    if (!chapter) return;
    setCurrentChapter(chapter);
    setQuestions(chapter.data);
    setCurrentIndex(0);
    setAnswerMap({});
    setMode("start");
  }, []);

  const startQuiz = useCallback(
    (options?: { shuffle?: boolean; reviewOnly?: boolean }) => {
      if (!currentChapter) return;

      const shuffle = options?.shuffle ?? shuffleEnabled;
      const reviewOnly = options?.reviewOnly ?? false;

      let items: QuizItem[];
      if (reviewOnly && wrongAnswers.length > 0) {
        items = wrongAnswers.map(
          (wa) => currentChapter.data.find((q) => q.id === wa.questionId)!
        );
      } else {
        items = [...currentChapter.data];
      }

      if (shuffle) {
        items = shuffleArray(items);
      }

      setQuestions(items);
      setCurrentIndex(0);
      setAnswerMap({});
      setMode("quiz");
      setShuffle(shuffle);
    },
    [currentChapter, shuffleEnabled, wrongAnswers]
  );

  const submitAnswer = useCallback(
    (userAnswer: string) => {
      if (!currentQuestion || isAnswered) return;

      const isCorrect =
        userAnswer.trim().replace(/\s+/g, "") ===
        currentQuestion.answer.trim().replace(/\s+/g, "");

      setAnswerMap((prev) => ({
        ...prev,
        [currentIndex]: {
          questionId: currentQuestion.id,
          userAnswer,
          isCorrect,
        },
      }));
    },
    [currentQuestion, isAnswered, currentIndex]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setMode("result");
    }
  }, [currentIndex, totalQuestions]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const goToStart = useCallback(() => {
    setMode("start");
    setCurrentIndex(0);
    setAnswerMap({});
  }, []);

  const goToLanding = useCallback(() => {
    setMode("landing");
    setCurrentChapter(null);
    setQuestions([]);
    setCurrentIndex(0);
    setAnswerMap({});
  }, []);

  const goToReview = useCallback(() => {
    setMode("review");
  }, []);

  return {
    mode,
    currentChapter,
    currentQuestion,
    currentIndex,
    totalQuestions,
    progress,
    answers,
    currentAnswer,
    score,
    wrongAnswers,
    isAnswered,
    shuffleEnabled,
    selectChapter,
    startQuiz,
    submitAnswer,
    nextQuestion,
    prevQuestion,
    goToStart,
    goToLanding,
    goToReview,
  };
}
