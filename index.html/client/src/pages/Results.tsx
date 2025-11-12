import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ClipboardList, Calendar, Clock, Trophy } from "lucide-react";
import type { QuizResult } from "@shared/schema";
import { categories } from "@shared/schema";

export default function Results() {
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  
  const results: QuizResult[] = JSON.parse(localStorage.getItem("quizResults") || "[]");
  const sortedResults = [...results].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const filteredResults = categoryFilter === "all" 
    ? sortedResults 
    : sortedResults.filter(r => r.categoryId === categoryFilter);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getScoreBadgeVariant = (percentage: number) => {
    if (percentage >= 80) return "default";
    if (percentage >= 60) return "secondary";
    return "destructive";
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/5 via-background to-background py-12 border-b">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <ClipboardList className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-serif font-bold" data-testid="text-results-title">
              Quiz Results
            </h1>
          </div>
          <p className="text-muted-foreground">
            View your quiz history and track your progress
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {results.length === 0 ? (
          <Card className="p-12 text-center">
            <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No results yet</h2>
            <p className="text-muted-foreground mb-6">
              Take your first quiz to see your results here
            </p>
            <Link href="/">
              <Button data-testid="button-start-first-quiz">Browse Quizzes</Button>
            </Link>
          </Card>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm text-muted-foreground">
                  Showing {filteredResults.length} of {results.length} results
                </p>
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[200px]" data-testid="select-category-filter">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {filteredResults.map((result) => {
                const percentage = Math.round((result.score / result.totalQuestions) * 100);
                
                return (
                  <Card 
                    key={result.id} 
                    className="p-6 hover-elevate transition-all"
                    data-testid={`card-result-${result.id}`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">
                            {result.categoryName} - {result.subcategoryName}
                          </h3>
                          <Badge 
                            variant={getScoreBadgeVariant(percentage)}
                            data-testid={`badge-score-${result.id}`}
                          >
                            {result.score}/{result.totalQuestions} ({percentage}%)
                          </Badge>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span data-testid={`text-date-${result.id}`}>{formatDate(result.date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span data-testid={`text-time-${result.id}`}>{formatTime(result.timeTaken)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Link href={`/result/${result.id}`}>
                          <Button variant="secondary" data-testid={`button-view-details-${result.id}`}>
                            View Details
                          </Button>
                        </Link>
                        <Link href={`/quiz/${result.subcategoryId}`}>
                          <Button variant="outline" data-testid={`button-retake-${result.id}`}>
                            Retake
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
