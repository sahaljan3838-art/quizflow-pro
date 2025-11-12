import { z } from "zod";

export interface Question {
  id: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: "A" | "B" | "C" | "D";
}

export interface Category {
  id: string;
  name: string;
  description: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  categoryId: string;
  name: string;
  questionCount: number;
  duration: number;
}

export interface QuizProgress {
  subcategoryId: string;
  currentQuestionIndex: number;
  answers: Record<number, "A" | "B" | "C" | "D">;
  timeRemaining: number;
  startTime: number;
}

export interface QuizResult {
  id: string;
  categoryId: string;
  categoryName: string;
  subcategoryId: string;
  subcategoryName: string;
  score: number;
  totalQuestions: number;
  timeTaken: number;
  date: string;
  answers: Array<{
    questionNumber: number;
    question: string;
    userAnswer: "A" | "B" | "C" | "D" | null;
    correctAnswer: "A" | "B" | "C" | "D";
    options: {
      A: string;
      B: string;
      C: string;
      D: string;
    };
    isCorrect: boolean;
  }>;
}

export const categories: Category[] = [
  {
    id: "acca",
    name: "ACCA",
    description: "Association of Chartered Certified Accountants",
    subcategories: [
      { id: "fa1", categoryId: "acca", name: "FA1", questionCount: 50, duration: 3600 },
      { id: "fa2", categoryId: "acca", name: "FA2", questionCount: 50, duration: 3600 },
      { id: "ma1", categoryId: "acca", name: "MA1", questionCount: 50, duration: 3600 },
      { id: "ma2", categoryId: "acca", name: "MA2", questionCount: 50, duration: 3600 },
    ],
  },
  {
    id: "ca",
    name: "CA",
    description: "Chartered Accountant",
    subcategories: [
      { id: "caf1", categoryId: "ca", name: "CAF1", questionCount: 50, duration: 3600 },
      { id: "caf2", categoryId: "ca", name: "CAF2", questionCount: 50, duration: 3600 },
      { id: "caf3", categoryId: "ca", name: "CAF3", questionCount: 50, duration: 3600 },
    ],
  },
  {
    id: "issb",
    name: "ISSB",
    description: "Inter Services Selection Board",
    subcategories: [
      { id: "verbal", categoryId: "issb", name: "Verbal", questionCount: 50, duration: 3600 },
      { id: "nonverbal", categoryId: "issb", name: "Non-Verbal", questionCount: 50, duration: 3600 },
      { id: "intelligence", categoryId: "issb", name: "Intelligence", questionCount: 50, duration: 3600 },
      { id: "academic", categoryId: "issb", name: "Academic", questionCount: 50, duration: 3600 },
    ],
  },
  {
    id: "mdcat",
    name: "MDCAT",
    description: "Medical and Dental College Admission Test",
    subcategories: [
      { id: "biology", categoryId: "mdcat", name: "Biology", questionCount: 50, duration: 3600 },
      { id: "chemistry", categoryId: "mdcat", name: "Chemistry", questionCount: 50, duration: 3600 },
      { id: "physics", categoryId: "mdcat", name: "Physics", questionCount: 50, duration: 3600 },
      { id: "english", categoryId: "mdcat", name: "English", questionCount: 50, duration: 3600 },
      { id: "logical", categoryId: "mdcat", name: "Logical Reasoning", questionCount: 50, duration: 3600 },
    ],
  },
];
