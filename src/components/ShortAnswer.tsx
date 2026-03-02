"use client";

import { useState } from "react";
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
  const [inputValue, setInputValue] = useState("");

  const isCorrect =
    userAnswer?.trim().replace(/\s+/g, "") ===
    answer.trim().replace(/\s+/g, "");

  const handleSubmit = () => {
    if (inputValue.trim()) {
      onSubmit(inputValue.trim());
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="정답을 입력하세요"
          value={isAnswered ? (userAnswer ?? "") : inputValue}
          onChange={(e) => !isAnswered && setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !isAnswered && handleSubmit()}
          disabled={isAnswered}
          className="h-12 text-base"
        />
        {!isAnswered && (
          <Button
            onClick={handleSubmit}
            disabled={!inputValue.trim()}
            className="h-12 px-4"
          >
            <Send className="h-4 w-4" />
          </Button>
        )}
      </div>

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
