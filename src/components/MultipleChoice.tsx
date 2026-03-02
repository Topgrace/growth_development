"use client";

import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MultipleChoiceProps {
  choices: string[];
  answer: string;
  isAnswered: boolean;
  selectedAnswer: string | null;
  onSelect: (choice: string) => void;
}

export function MultipleChoice({
  choices,
  answer,
  isAnswered,
  selectedAnswer,
  onSelect,
}: MultipleChoiceProps) {
  return (
    <div className="space-y-2">
      {choices.map((choice, index) => {
        const isCorrectChoice = choice === answer;
        const isSelected = selectedAnswer === choice;

        let variant: "default" | "outline" | "secondary" | "destructive" | "ghost" = "outline";
        let extraClass = "";

        if (isAnswered) {
          if (isCorrectChoice) {
            variant = "default";
            extraClass = "bg-green-600 hover:bg-green-600 text-white border-green-600";
          } else if (isSelected && !isCorrectChoice) {
            variant = "destructive";
            extraClass = "bg-red-500 hover:bg-red-500 text-white border-red-500";
          } else {
            extraClass = "opacity-50";
          }
        }

        return (
          <Button
            key={index}
            variant={variant}
            className={cn(
              "w-full min-h-12 h-auto py-3 px-4 text-left justify-start whitespace-normal text-sm leading-relaxed",
              extraClass
            )}
            onClick={() => !isAnswered && onSelect(choice)}
            disabled={isAnswered}
          >
            <span className="mr-2 shrink-0 font-bold">{index + 1}.</span>
            <span className="flex-1">{choice}</span>
            {isAnswered && isCorrectChoice && (
              <Check className="ml-2 h-4 w-4 shrink-0" />
            )}
            {isAnswered && isSelected && !isCorrectChoice && (
              <X className="ml-2 h-4 w-4 shrink-0" />
            )}
          </Button>
        );
      })}
    </div>
  );
}
