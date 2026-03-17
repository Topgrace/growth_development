"use client";

import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check, X, Send } from "lucide-react";

interface ShortAnswerProps {
  answer: string;
  isAnswered: boolean;
  userAnswer: string | null;
  onSubmit: (value: string) => void;
}

export function ShortAnswer({
  answer,
  isAnswered,
  userAnswer,
  onSubmit,
}: ShortAnswerProps) {
  const answerParts = answer.split(",").map((s) => s.trim());
  const isMultiple = answerParts.length > 1;

  const [inputValues, setInputValues] = useState<string[]>(() =>
    answerParts.map(() => "")
  );
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!isAnswered) {
      setInputValues(answerParts.map(() => ""));
    }
  }, [answer, isAnswered]);

  const userParts = userAnswer ? userAnswer.split(",").map((s) => s.trim()) : [];

  const isCorrect = isMultiple
    ? answerParts.every(
        (part, i) =>
          (userParts[i] ?? "").replace(/\s+/g, "") ===
          part.replace(/\s+/g, "")
      )
    : (userAnswer ?? "").trim().replace(/\s+/g, "") ===
      answer.trim().replace(/\s+/g, "");

  const handleChange = (index: number, value: string) => {
    if (isAnswered) return;
    setInputValues((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (isMultiple && index < answerParts.length - 1) {
        inputRefs.current[index + 1]?.focus();
      } else {
        handleSubmit();
      }
    }
  };

  const handleSubmit = () => {
    if (isMultiple) {
      if (inputValues.every((v) => v.trim())) {
        onSubmit(inputValues.map((v) => v.trim()).join(", "));
      }
    } else {
      if (inputValues[0].trim()) {
        onSubmit(inputValues[0].trim());
      }
    }
  };

  const allFilled = inputValues.every((v) => v.trim());

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {answerParts.map((_, index) => (
          <div key={index} className="flex gap-2 items-center">
            {isMultiple && (
              <span className="text-sm text-muted-foreground w-6 shrink-0 text-right">
                {index + 1}.
              </span>
            )}
            <Input
              ref={(el) => { inputRefs.current[index] = el; }}
              placeholder={
                isMultiple
                  ? `${index + 1}번째 답을 입력하세요`
                  : "정답을 입력하세요"
              }
              value={
                isAnswered ? (userParts[index] ?? "") : (inputValues[index] ?? "")
              }
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              disabled={isAnswered}
              className={`h-12 text-base ${
                isAnswered
                  ? (userParts[index] ?? "").replace(/\s+/g, "") ===
                    answerParts[index].replace(/\s+/g, "")
                    ? "border-green-500"
                    : "border-red-500"
                  : ""
              }`}
            />
          </div>
        ))}
      </div>

      {!isAnswered && (
        <Button
          onClick={handleSubmit}
          disabled={!allFilled}
          className="w-full h-12"
        >
          <Send className="mr-2 h-4 w-4" />
          제출
        </Button>
      )}

      {isAnswered && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg ${
            isCorrect
              ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200"
              : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"
          }`}
        >
          {isCorrect ? (
            <Check className="h-5 w-5 shrink-0" />
          ) : (
            <X className="h-5 w-5 shrink-0" />
          )}
          <div>
            {isCorrect ? (
              <span className="font-medium">정답입니다!</span>
            ) : (
              <div>
                <span className="font-medium">오답!</span>
                <span className="ml-2">
                  정답: <strong>{answer}</strong>
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
