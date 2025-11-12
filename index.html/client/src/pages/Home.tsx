import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, BookOpen, Shield, Stethoscope } from "lucide-react";
import { categories } from "@shared/schema";

const categoryIcons = {
  acca: BookOpen,
  ca: GraduationCap,
  issb: Shield,
  mdcat: Stethoscope,
};

const categoryColors = {
  acca: "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
  ca: "bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400",
  issb: "bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400",
  mdcat: "bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 via-background to-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4" data-testid="text-hero-title">
            Master Your Exams with QuizMaster
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Practice with comprehensive question sets for ACCA, CA, ISSB, and MDCAT exams. 
            Track your progress and improve your scores.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id as keyof typeof categoryIcons];
            const colorClass = categoryColors[category.id as keyof typeof categoryColors];
            
            return (
              <Link key={category.id} href={`/category/${category.id}`}>
                <Card 
                  className="p-8 hover-elevate active-elevate-2 cursor-pointer transition-all aspect-[4/3] flex flex-col justify-between"
                  data-testid={`card-category-${category.id}`}
                >
                  <div>
                    <div className={`w-16 h-16 rounded-lg ${colorClass} flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-serif font-semibold mb-2">{category.name}</h2>
                    <p className="text-muted-foreground text-sm">{category.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <Badge variant="secondary" data-testid={`badge-paper-count-${category.id}`}>
                      {category.subcategories.length} {category.subcategories.length === 1 ? 'Paper' : 'Papers'}
                    </Badge>
                    <span className="text-sm text-muted-foreground">50 Questions each</span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
