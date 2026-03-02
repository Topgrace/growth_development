"use client";

import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

interface HeaderProps {
  currentIndex: number;
  totalQuestions: number;
  progress: number;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function Header({
  currentIndex,
  totalQuestions,
  progress,
  darkMode,
  onToggleDark,
}: HeaderProps) {
  return (
    <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-muted-foreground">
          {currentIndex + 1} / {totalQuestions}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleDark}
          className="h-8 w-8"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}
