export interface QuizItem {
  id: number;
  type: "선다형" | "단답형";
  question: string;
  description: string | null;
  choices: string[] | null;
  answer: string;
}

export type QuizMode = "start" | "quiz" | "result" | "review";

export interface QuizAnswer {
  questionId: number;
  userAnswer: string;
  isCorrect: boolean;
}
