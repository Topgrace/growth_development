"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Shuffle, RotateCcw, List, ArrowLeft } from "lucide-react";

interface StartScreenProps {
  chapterTitle: string;
  totalQuestions: number;
  hasWrongAnswers: boolean;
  onStart: (options?: { shuffle?: boolean; reviewOnly?: boolean }) => void;
  onReview: () => void;
  onGoBack: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function StartScreen({
  chapterTitle,
  totalQuestions,
  hasWrongAnswers,
  onStart,
  onReview,
  onGoBack,
  darkMode,
  onToggleDark,
}: StartScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-start mb-2">
            <Button variant="ghost" size="icon" onClick={onGoBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">성장발달</CardTitle>
          <CardDescription className="text-base">
            {chapterTitle} 퀴즈 학습
          </CardDescription>
          <p className="text-sm text-muted-foreground mt-2">
            총 {totalQuestions}문항
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            className="w-full h-12 text-base"
            onClick={() => onStart()}
          >
            <BookOpen className="mr-2 h-5 w-5" />
            순서대로 풀기
          </Button>
          <Button
            variant="secondary"
            className="w-full h-12 text-base"
            onClick={() => onStart({ shuffle: true })}
          >
            <Shuffle className="mr-2 h-5 w-5" />
            랜덤으로 풀기
          </Button>
          {hasWrongAnswers && (
            <Button
              variant="outline"
              className="w-full h-12 text-base"
              onClick={() => onStart({ reviewOnly: true })}
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              오답만 다시 풀기
            </Button>
          )}
          <Button
            variant="ghost"
            className="w-full h-12 text-base"
            onClick={onReview}
          >
            <List className="mr-2 h-5 w-5" />
            전체 보기
          </Button>
          <div className="flex justify-center pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleDark}
              className="text-muted-foreground"
            >
              {darkMode ? "라이트 모드" : "다크 모드"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
