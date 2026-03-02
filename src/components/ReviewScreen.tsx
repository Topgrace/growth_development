"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { quizData } from "@/data/quizData";

interface ReviewScreenProps {
  onGoBack: () => void;
}

export function ReviewScreen({ onGoBack }: ReviewScreenProps) {
  return (
    <div className="min-h-screen pb-8">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <Button variant="ghost" size="icon" onClick={onGoBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">전체 문항 보기</h1>
        </div>
      </div>

      <div className="p-4 max-w-lg mx-auto space-y-4">
        {quizData.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-xs">
                  Q{item.id}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {item.type === "선다형" ? "객관식" : "주관식"}
                </Badge>
              </div>
              <h3 className="text-base font-medium leading-relaxed">
                {item.question}
              </h3>
            </CardHeader>
            <CardContent className="space-y-3">
              {item.description && (
                <div className="bg-muted/50 rounded-lg p-3 text-sm leading-relaxed whitespace-pre-line">
                  {item.description}
                </div>
              )}

              {item.choices && (
                <div className="space-y-1">
                  {item.choices.map((choice, idx) => (
                    <div
                      key={idx}
                      className={`text-sm py-1.5 px-3 rounded ${
                        choice === item.answer
                          ? "bg-green-50 text-green-800 font-medium dark:bg-green-950 dark:text-green-200"
                          : "text-muted-foreground"
                      }`}
                    >
                      {idx + 1}. {choice}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs text-muted-foreground">정답:</span>
                <Badge className="bg-green-600 hover:bg-green-600 text-white">
                  {item.answer}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
