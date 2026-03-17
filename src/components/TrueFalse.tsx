"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrueFalseProps {
  answer: string;
  isAnswered: boolean;
  selectedAnswer: string | null;
  onSelect: (value: string) => void;
}

export function TrueFalse({
  answer,
  isAnswered,
  selectedAnswer,
  onSelect,
}: TrueFalseProps) {
  const options = [
    { label: "O", value: "O" },
    { label: "X", value: "X" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((option) => {
        const isCorrect = option.value === answer;
        const isSelected = selectedAnswer === option.value;

        let extraClass = "";
        if (isAnswered) {
          if (isCorrect) {
            extraClass = "bg-green-600 hover:bg-green-600 text-white border-green-600";
          } else if (isSelected && !isCorrect) {
            extraClass = "bg-red-500 hover:bg-red-500 text-white border-red-500";
          } else {
            extraClass = "opacity-50";
          }
        }

        return (
          <Button
            key={option.value}
            variant="outline"
            className={cn(
              "h-20 text-3xl font-bold",
              extraClass
            )}
            onClick={() => !isAnswered && onSelect(option.value)}
            disabled={isAnswered}
          >
            <span className="text-4xl font-bold">{option.label}</span>
            {isAnswered && isCorrect && (
              <Check className="ml-2 h-5 w-5" />
            )}
          </Button>
        );
      })}
    </div>
  );
}
