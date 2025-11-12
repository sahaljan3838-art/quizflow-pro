import { Link, useRoute } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Clock, FileQuestion, Home } from "lucide-react";
import { categories } from "@shared/schema";

export default function Category() {
  const [, params] = useRoute("/category/:id");
  const categoryId = params?.id;
  
  const category = categories.find((c) => c.id === categoryId);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Category not found</h1>
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getLastAttempt = (subcategoryId: string) => {
    const results = JSON.parse(localStorage.getItem("quizResults") || "[]");
    const attempts = results.filter((r: any) => r.subcategoryId === subcategoryId);
    if (attempts.length === 0) return null;
    return attempts[attempts.length - 1];
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/5 via-background to-background py-12 border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/">
              <a className="hover-elevate px-2 py-1 rounded flex items-center gap-1" data-testid="link-breadcrumb-home">
                <Home className="w-4 h-4" />
                Home
              </a>
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span data-testid="text-breadcrumb-category">{category.name}</span>
          </div>
          <h1 className="text-4xl font-serif font-bold mb-2" data-testid="text-category-title">{category.name}</h1>
          <p className="text-muted-foreground">{category.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.subcategories.map((subcategory) => {
            const lastAttempt = getLastAttempt(subcategory.id);
            
            return (
              <Card key={subcategory.id} className="p-6 flex flex-col gap-4" data-testid={`card-subcategory-${subcategory.id}`}>
                <div>
                  <h3 className="text-xl font-semibold mb-3">{subcategory.name}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileQuestion className="w-4 h-4" />
                      <span>50 Questions</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>60 Minutes</span>
                    </div>
                  </div>
                  {lastAttempt && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-2">Last attempt:</p>
                      <Badge variant="secondary" data-testid={`badge-last-score-${subcategory.id}`}>
                        {lastAttempt.score}/{lastAttempt.totalQuestions}
                      </Badge>
                    </div>
                  )}
                </div>
                <Link href={`/quiz/${subcategory.id}`}>
                  <Button className="w-full" data-testid={`button-start-quiz-${subcategory.id}`}>
                    {lastAttempt ? 'Retake Quiz' : 'Start Quiz'}
                  </Button>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
