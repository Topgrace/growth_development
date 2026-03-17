"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ChevronRight } from "lucide-react";
import { chapters } from "@/data/quizData";

interface LandingPageProps {
  onSelectChapter: (chapterId: string) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function LandingPage({
  onSelectChapter,
  darkMode,
  onToggleDark,
}: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">성장발달</h1>
          <p className="text-muted-foreground">퀴즈 학습</p>
        </div>

        <div className="space-y-3">
          {chapters.map((chapter) => (
            <Card
              key={chapter.id}
              className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50 active:scale-[0.98]"
              onClick={() => onSelectChapter(chapter.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{chapter.title}</CardTitle>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>{chapter.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Badge variant="secondary" className="text-xs">
                  {chapter.data.length}문항
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleDark}
            className="text-muted-foreground"
          >
            {darkMode ? "라이트 모드" : "다크 모드"}
          </Button>
        </div>
      </div>
    </div>
  );
}
