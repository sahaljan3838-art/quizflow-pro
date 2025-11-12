import { useState, useEffect, useRef } from "react";
import { useRoute, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from "@/components/ui/alert-dialog";
import { ChevronLeft, ChevronRight, Clock, X } from "lucide-react";
import { categories, type Question, type QuizProgress } from "@shared/schema";

export default function Quiz() {
  const [, params] = useRoute("/quiz/:subcategoryId");
  const [, setLocation] = useLocation();
  const subcategoryId = params?.subcategoryId;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, "A" | "B" | "C" | "D">>({});
  const [timeRemaining, setTimeRemaining] = useState(3600);
  const [startTime] = useState(Date.now());
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const category = categories.find((c) => 
    c.subcategories.some((s) => s.id === subcategoryId)
  );
  const subcategory = category?.subcategories.find((s) => s.id === subcategoryId);

  const answersRef = useRef(answers);
  const questionsRef = useRef(questions);
  const timeRemainingRef = useRef(timeRemaining);

  useEffect(() => {
    answersRef.current = answers;
    questionsRef.current = questions;
    timeRemainingRef.current = timeRemaining;
  }, [answers, questions, timeRemaining]);

  useEffect(() => {
    if (!subcategoryId) return;

    const loadQuestions = async () => {
      try {
        const response = await fetch(`/data/${subcategoryId}.json`);
        const data = await response.json();
        setQuestions(data);
        
        const savedProgress = localStorage.getItem(`quiz_progress_${subcategoryId}`);
        if (savedProgress) {
          const progress: QuizProgress = JSON.parse(savedProgress);
          setCurrentIndex(progress.currentQuestionIndex);
          setAnswers(progress.answers);
          setTimeRemaining(progress.timeRemaining);
        }
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to load questions:", error);
        setIsLoading(false);
      }
    };

    loadQuestions();
  }, [subcategoryId]);

  useEffect(() => {
    if (isLoading) return;
    
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (!subcategoryId || !category || !subcategory || questionsRef.current.length === 0) return 0;

          const timeTaken = 3600 - timeRemainingRef.current;
          const currentAnswers = answersRef.current;
          const currentQuestions = questionsRef.current;

          const resultAnswers = currentQuestions.map((q, idx) => ({
            questionNumber: idx + 1,
            question: q.question,
            userAnswer: currentAnswers[idx] || null,
            correctAnswer: q.correctAnswer,
            options: q.options,
            isCorrect: currentAnswers[idx] === q.correctAnswer,
          }));

          const score = resultAnswers.filter((a) => a.isCorrect).length;

          const result = {
            id: Date.now().toString(),
            categoryId: category.id,
            categoryName: category.name,
            subcategoryId,
            subcategoryName: subcategory.name,
            score,
            totalQuestions: currentQuestions.length,
            timeTaken,
            date: new Date().toISOString(),
            answers: resultAnswers,
          };

          const results = JSON.parse(localStorage.getItem("quizResults") || "[]");
          results.push(result);
          localStorage.setItem("quizResults", JSON.stringify(results));
          localStorage.removeItem(`quiz_progress_${subcategoryId}`);

          setLocation(`/result/${result.id}`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isLoading, subcategoryId, category, subcategory, setLocation]);

  useEffect(() => {
    if (isLoading || !subcategoryId) return;
    
    const progress: QuizProgress = {
      subcategoryId,
      currentQuestionIndex: currentIndex,
      answers,
      timeRemaining,
      startTime,
    };
    localStorage.setItem(`quiz_progress_${subcategoryId}`, JSON.stringify(progress));
  }, [currentIndex, answers, timeRemaining, subcategoryId, isLoading, startTime]);

  const handleAnswer = (option: "A" | "B" | "C" | "D") => {
    setAnswers({ ...answers, [currentIndex]: option });
  };

  const handleSubmit = () => {
    if (!subcategoryId || !category || !subcategory) return;

    const timeTaken = 3600 - timeRemaining;
    const resultAnswers = questions.map((q, idx) => ({
      questionNumber: idx + 1,
      question: q.question,
      userAnswer: answers[idx] || null,
      correctAnswer: q.correctAnswer,
      options: q.options,
      isCorrect: answers[idx] === q.correctAnswer,
    }));

    const score = resultAnswers.filter((a) => a.isCorrect).length;

    const result = {
      id: Date.now().toString(),
      categoryId: category.id,
      categoryName: category.name,
      subcategoryId,
      subcategoryName: subcategory.name,
      score,
      totalQuestions: questions.length,
      timeTaken,
      date: new Date().toISOString(),
      answers: resultAnswers,
    };

    const results = JSON.parse(localStorage.getItem("quizResults") || "[]");
    results.push(result);
    localStorage.setItem("quizResults", JSON.stringify(results));
    localStorage.removeItem(`quiz_progress_${subcategoryId}`);

    setLocation(`/result/${result.id}`);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progressPercentage = ((currentIndex + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;
  const isWarning = timeRemaining < 600;
  const isCritical = timeRemaining < 300;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Questions not available</h1>
          <Button onClick={() => setLocation("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="sticky top-0 z-40 bg-background border-b">
        <div className="h-16 max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className={`flex items-center gap-2 text-2xl font-semibold ${
            isCritical ? "text-destructive animate-pulse" : isWarning ? "text-orange-500" : ""
          }`}>
            <Clock className="w-5 h-5" />
            <span data-testid="text-timer">{formatTime(timeRemaining)}</span>
          </div>
          
          <div className="text-center">
            <span className="text-sm font-medium" data-testid="text-progress">
              Question {currentIndex + 1} / {questions.length}
            </span>
          </div>

          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setShowExitDialog(true)}
            data-testid="button-exit-quiz"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <Progress value={progressPercentage} className="h-2 rounded-none" />
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-3xl p-8" data-testid="card-question">
          <Badge className="mb-6" data-testid="badge-question-number">Q.{currentIndex + 1}</Badge>
          
          <h2 className="text-xl font-medium mb-6 leading-relaxed" data-testid="text-question">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {(["A", "B", "C", "D"] as const).map((option) => {
              const isSelected = answers[currentIndex] === option;
              return (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border hover-elevate active-elevate-2"
                  }`}
                  data-testid={`button-option-${option}`}
                >
                  <div className="flex gap-3">
                    <span className="font-semibold min-w-[1.5rem]">{option}.</span>
                    <span>{currentQuestion.options[option]}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="sticky bottom-0 bg-background border-t">
        <div className="h-20 max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            className="gap-2"
            data-testid="button-previous"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>

          <div className="text-sm text-muted-foreground" data-testid="text-answered-count">
            {answeredCount} / {questions.length} answered
          </div>

          {currentIndex === questions.length - 1 ? (
            <Button
              onClick={() => setShowSubmitDialog(true)}
              data-testid="button-submit"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={() => setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1))}
              className="gap-2"
              data-testid="button-next"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Exit Quiz?</AlertDialogTitle>
            <AlertDialogDescription>
              Your progress will be saved. You can resume this quiz later from where you left off.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-exit">Continue Quiz</AlertDialogCancel>
            <AlertDialogAction onClick={() => setLocation("/")} data-testid="button-confirm-exit">
              Exit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Submit Quiz?</AlertDialogTitle>
            <AlertDialogDescription>
              You have answered {answeredCount} out of {questions.length} questions. 
              {answeredCount < questions.length && " Unanswered questions will be marked as incorrect."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-submit">Review Answers</AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit} data-testid="button-confirm-submit">
              Submit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
