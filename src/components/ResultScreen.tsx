"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trophy, RotateCcw, Home, List } from "lucide-react";
import type { QuizAnswer } from "@/types/quiz";

interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  answers: QuizAnswer[];
  onRestart: () => void;
  onRetryWrong: () => void;
  onGoHome: () => void;
  onReview: () => void;
}

export function ResultScreen({
  score,
  totalQuestions,
  answers,
  onRestart,
  onRetryWrong,
  onGoHome,
  onReview,
}: ResultScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const wrongCount = answers.filter((a) => !a.isCorrect).length;

  let emoji: string;
  let message: string;

  if (percentage === 100) {
    emoji = "🎉";
    message = "완벽합니다!";
  } else if (percentage >= 80) {
    emoji = "👏";
    message = "잘했어요!";
  } else if (percentage >= 60) {
    emoji = "💪";
    message = "조금 더 노력해봐요!";
  } else {
    emoji = "📚";
    message = "복습이 필요해요!";
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="text-5xl mb-3">{emoji}</div>
          <CardTitle className="text-2xl">{message}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Trophy className="h-6 w-6 text-yellow-500" />
              <span className="text-4xl font-bold">{score}</span>
              <span className="text-2xl text-muted-foreground">
                / {totalQuestions}
              </span>
            </div>
            <p className="text-lg text-muted-foreground">
              정답률 {percentage}%
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="bg-green-50 dark:bg-green-950 rounded-lg p-3">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {score}
              </div>
              <div className="text-xs text-green-700 dark:text-green-300">
                정답
              </div>
            </div>
            <div className="bg-red-50 dark:bg-red-950 rounded-lg p-3">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {wrongCount}
              </div>
              <div className="text-xs text-red-700 dark:text-red-300">
                오답
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Button className="w-full h-12" onClick={onRestart}>
              <RotateCcw className="mr-2 h-4 w-4" />
              다시 풀기
            </Button>
            {wrongCount > 0 && (
              <Button
                variant="outline"
                className="w-full h-12"
                onClick={onRetryWrong}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                오답만 다시 풀기 ({wrongCount}문항)
              </Button>
            )}
            <Button
              variant="ghost"
              className="w-full h-12"
              onClick={onReview}
            >
              <List className="mr-2 h-4 w-4" />
              전체 문항 보기
            </Button>
            <Button
              variant="ghost"
              className="w-full h-12"
              onClick={onGoHome}
            >
              <Home className="mr-2 h-4 w-4" />
              처음으로
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
