export interface QuizItem {
  id: number;
  type: "선다형" | "단답형" | "진위형";
  question: string;
  description: string | null;
  choices: string[] | null;
  answer: string;
}

export type QuizMode = "landing" | "start" | "quiz" | "result" | "review";

export interface QuizAnswer {
  questionId: number;
  userAnswer: string;
  isCorrect: boolean;
}

export interface ChapterInfo {
  id: string;
  title: string;
  subtitle: string;
  data: QuizItem[];
}
