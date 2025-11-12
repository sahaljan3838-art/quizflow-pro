import { useRoute, Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, Circle, Clock, Calendar } from "lucide-react";
import type { QuizResult } from "@shared/schema";

export default function Result() {
  const [, params] = useRoute("/result/:id");
  const resultId = params?.id;

  const results: QuizResult[] = JSON.parse(localStorage.getItem("quizResults") || "[]");
  const result = results.find((r) => r.id === resultId);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Result not found</h1>
          <Link href="/results">
            <Button>View All Results</Button>
          </Link>
        </div>
      </div>
    );
  }

  const percentage = Math.round((result.score / result.totalQuestions) * 100);
  const correctCount = result.answers.filter((a) => a.isCorrect).length;
  const incorrectCount = result.answers.filter((a) => !a.isCorrect && a.userAnswer).length;
  const unansweredCount = result.answers.filter((a) => !a.userAnswer).length;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 via-background to-background py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-primary/10 mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary" data-testid="text-score">
                {result.score}/{result.totalQuestions}
              </div>
            </div>
          </div>
          
          <div className="text-5xl font-bold mb-4" data-testid="text-percentage">{percentage}%</div>
          
          <h1 className="text-2xl font-serif font-semibold mb-2" data-testid="text-result-title">
            {result.categoryName} - {result.subcategoryName}
          </h1>
          
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span data-testid="text-time-taken">{formatTime(result.timeTaken)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span data-testid="text-date">{formatDate(result.date)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-8 pb-16">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-6 text-center">
            <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold mb-1" data-testid="text-correct-count">{correctCount}</div>
            <div className="text-sm text-muted-foreground">Correct</div>
          </Card>
          <Card className="p-6 text-center">
            <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold mb-1" data-testid="text-incorrect-count">{incorrectCount}</div>
            <div className="text-sm text-muted-foreground">Incorrect</div>
          </Card>
          <Card className="p-6 text-center">
            <Circle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <div className="text-2xl font-bold mb-1" data-testid="text-unanswered-count">{unansweredCount}</div>
            <div className="text-sm text-muted-foreground">Unanswered</div>
          </Card>
        </div>

        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Question Review</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {result.answers.map((answer, idx) => (
              <AccordionItem 
                key={idx} 
                value={`item-${idx}`}
                className={`border rounded-lg px-4 ${
                  answer.isCorrect 
                    ? "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-900" 
                    : !answer.userAnswer
                    ? "bg-muted/50"
                    : "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900"
                }`}
                data-testid={`accordion-question-${idx + 1}`}
              >
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3 text-left">
                    {answer.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : !answer.userAnswer ? (
                      <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="font-medium">Question {answer.questionNumber}</div>
                      <div className="text-sm text-muted-foreground flex gap-4">
                        <span>Your answer: {answer.userAnswer || "Not answered"}</span>
                        {!answer.isCorrect && (
                          <span>Correct: {answer.correctAnswer}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4">
                  <div className="space-y-3">
                    <p className="font-medium">{answer.question}</p>
                    <div className="space-y-2">
                      {(["A", "B", "C", "D"] as const).map((option) => {
                        const isCorrect = option === answer.correctAnswer;
                        const isUserAnswer = option === answer.userAnswer;
                        return (
                          <div
                            key={option}
                            className={`p-3 rounded-md ${
                              isCorrect
                                ? "bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-800"
                                : isUserAnswer
                                ? "bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-800"
                                : "bg-muted/50"
                            }`}
                          >
                            <span className="font-semibold mr-2">{option}.</span>
                            {answer.options[option]}
                            {isCorrect && <Badge className="ml-2 bg-green-600">Correct</Badge>}
                            {isUserAnswer && !isCorrect && <Badge variant="destructive" className="ml-2">Your Answer</Badge>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href={`/quiz/${result.subcategoryId}`}>
            <Button size="lg" data-testid="button-retake-quiz">Retake Quiz</Button>
          </Link>
          <Link href="/results">
            <Button variant="secondary" size="lg" data-testid="button-view-all-results">View All Results</Button>
          </Link>
          <Link href={`/category/${result.categoryId}`}>
            <Button variant="outline" size="lg" data-testid="button-back-to-category">Back to {result.categoryName}</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
