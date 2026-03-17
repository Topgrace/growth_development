"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { QuizItem, QuizAnswer } from "@/types/quiz";
import { MultipleChoice } from "./MultipleChoice";
import { ShortAnswer } from "./ShortAnswer";
import { TrueFalse } from "./TrueFalse";

interface QuizCardProps {
  question: QuizItem;
  currentIndex: number;
  totalQuestions: number;
  isAnswered: boolean;
  currentAnswer: QuizAnswer | undefined;
  onSubmitAnswer: (answer: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

function getTypeBadge(type: QuizItem["type"]) {
  switch (type) {
    case "선다형":
      return "객관식";
    case "단답형":
      return "주관식";
    case "진위형":
      return "OX";
  }
}

export function QuizCard({
  question,
  currentIndex,
  totalQuestions,
  isAnswered,
  currentAnswer,
  onSubmitAnswer,
  onNext,
  onPrev,
}: QuizCardProps) {
  const isLast = currentIndex === totalQuestions - 1;

  return (
    <div className="p-4 max-w-lg mx-auto">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="secondary">{getTypeBadge(question.type)}</Badge>
            <span className="text-xs text-muted-foreground">
              Q{question.id}
            </span>
          </div>
          <h2 className="text-lg font-semibold leading-relaxed">
            {question.question}
          </h2>
        </CardHeader>

        <CardContent className="space-y-4">
          {question.description && (
            <div className="bg-muted/50 rounded-lg p-4 text-sm leading-relaxed whitespace-pre-line">
              {question.description}
            </div>
          )}

          {question.type === "선다형" && question.choices ? (
            <MultipleChoice
              choices={question.choices}
              answer={question.answer}
              isAnswered={isAnswered}
              selectedAnswer={currentAnswer?.userAnswer ?? null}
              onSelect={onSubmitAnswer}
            />
          ) : question.type === "진위형" ? (
            <TrueFalse
              answer={question.answer}
              isAnswered={isAnswered}
              selectedAnswer={currentAnswer?.userAnswer ?? null}
              onSelect={onSubmitAnswer}
            />
          ) : (
            <ShortAnswer
              answer={question.answer}
              isAnswered={isAnswered}
              userAnswer={currentAnswer?.userAnswer ?? null}
              onSubmit={onSubmitAnswer}
            />
          )}

          {isAnswered && (question.type === "선다형" || question.type === "진위형") && (
            <div
              className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
                currentAnswer?.isCorrect
                  ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200"
                  : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"
              }`}
            >
              {currentAnswer?.isCorrect ? (
                <span className="font-medium">정답입니다!</span>
              ) : (
                <span>
                  <span className="font-medium">오답!</span> 정답:{" "}
                  <strong>{question.answer}</strong>
                </span>
              )}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-between pt-4">
          <Button
            variant="ghost"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="h-11"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            이전
          </Button>
          <Button
            onClick={onNext}
            disabled={!isAnswered}
            className="h-11"
          >
            {isLast ? "결과 보기" : "다음"}
            {!isLast && <ChevronRight className="ml-1 h-4 w-4" />}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
