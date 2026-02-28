"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface GradeSummaryProps {
  finalGrade: number;
  breakdown: {
    quizzes: number;
    assignments: number;
    exams: number;
  };
}

export function GradeSummary({ finalGrade, breakdown }: GradeSummaryProps) {
  const getGradeColor = (grade: number) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-primary';
    if (grade >= 70) return 'text-blue-500';
    if (grade >= 60) return 'text-amber-500';
    return 'text-destructive';
  };

  const getLetterGrade = (grade: number) => {
    if (grade >= 90) return 'A';
    if (grade >= 80) return 'B';
    if (grade >= 70) return 'C';
    if (grade >= 60) return 'D';
    return 'F';
  };

  return (
    <Card className="border-none bg-primary text-primary-foreground shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-2xl group-hover:bg-white/20 transition-all duration-700" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full translate-y-12 -translate-x-12 blur-xl" />
      
      <CardContent className="p-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-primary-foreground/80 font-semibold tracking-wider uppercase text-xs">Estimated Final Grade</p>
          <div className="relative inline-flex items-center justify-center">
            <span className="text-7xl font-bold tracking-tighter drop-shadow-md">
              {finalGrade.toFixed(1)}%
            </span>
            <div className="absolute -right-12 -top-2 bg-accent text-accent-foreground rounded-full w-12 h-12 flex items-center justify-center text-xl font-black shadow-lg">
              {getLetterGrade(finalGrade)}
            </div>
          </div>
          
          <div className="w-full space-y-4 mt-8 pt-6 border-t border-white/10">
            <CategoryMetric label="Quizzes" value={breakdown.quizzes} />
            <CategoryMetric label="Assignments" value={breakdown.assignments} />
            <CategoryMetric label="Exams" value={breakdown.exams} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CategoryMetric({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-semibold">
        <span>{label}</span>
        <span>{value.toFixed(1)}%</span>
      </div>
      <Progress value={value} className="h-1.5 bg-white/20" indicatorClassName="bg-accent" />
    </div>
  );
}