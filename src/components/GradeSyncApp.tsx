"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScoreCategoryInput } from '@/components/ScoreCategoryInput';
import { GradeSummary } from '@/components/GradeSummary';
import { AIInsights } from '@/components/AIInsights';
import { receiveAcademicInsights, type ReceiveAcademicInsightsOutput } from '@/ai/flows/receive-academic-insights-flow';
import { Calculator, Sparkles, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function GradeSyncApp() {
  const { toast } = useToast();
  const [quizzes, setQuizzes] = useState<number[]>([0]);
  const [assignments, setAssignments] = useState<number[]>([0]);
  const [exams, setExams] = useState<number[]>([0]);
  
  const [insights, setInsights] = useState<ReceiveAcademicInsightsOutput | null>(null);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);

  // Weights
  const QUIZ_WEIGHT = 0.3;
  const ASSIGNMENT_WEIGHT = 0.3;
  const EXAM_WEIGHT = 0.4;

  const calculateAvg = (arr: number[]) => {
    if (arr.length === 0) return 0;
    const sum = arr.reduce((a, b) => a + b, 0);
    return sum / arr.length;
  };

  const quizAvg = useMemo(() => calculateAvg(quizzes), [quizzes]);
  const assignmentAvg = useMemo(() => calculateAvg(assignments), [assignments]);
  const examAvg = useMemo(() => calculateAvg(exams), [exams]);

  const finalGrade = useMemo(() => {
    return (quizAvg * QUIZ_WEIGHT) + (assignmentAvg * ASSIGNMENT_WEIGHT) + (examAvg * EXAM_WEIGHT);
  }, [quizAvg, assignmentAvg, examAvg]);

  const fetchInsights = async () => {
    setIsLoadingInsights(true);
    try {
      const result = await receiveAcademicInsights({
        quizzes,
        assignments,
        exams,
      });
      setInsights(result);
    } catch (error) {
      toast({
        title: "Error fetching insights",
        description: "Could not retrieve academic advice at this time.",
        variant: "destructive",
      });
    } finally {
      setIsLoadingInsights(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Input Section */}
      <div className="lg:col-span-7 space-y-6">
        <Card className="border-none shadow-xl bg-card overflow-hidden">
          <CardHeader className="bg-primary/5 border-b border-primary/10">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-primary" />
              <CardTitle className="text-xl font-headline">Score Entry</CardTitle>
            </div>
            <CardDescription>
              Input your raw scores (0-100) for each category.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-8">
            <ScoreCategoryInput 
              label="Quizzes" 
              scores={quizzes} 
              setScores={setQuizzes} 
              weight={QUIZ_WEIGHT}
              icon="book"
            />
            <ScoreCategoryInput 
              label="Assignments" 
              scores={assignments} 
              setScores={setAssignments} 
              weight={ASSIGNMENT_WEIGHT}
              icon="file-text"
            />
            <ScoreCategoryInput 
              label="Exams" 
              scores={exams} 
              setScores={setExams} 
              weight={EXAM_WEIGHT}
              icon="graduation-cap"
            />
          </CardContent>
        </Card>
      </div>

      {/* Summary Section */}
      <div className="lg:col-span-5 space-y-6">
        <GradeSummary 
          finalGrade={finalGrade} 
          breakdown={{
            quizzes: quizAvg,
            assignments: assignmentAvg,
            exams: examAvg
          }} 
        />

        <Card className="border-none shadow-xl bg-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                <CardTitle className="text-xl font-headline">Academic Insights</CardTitle>
              </div>
              <button
                onClick={fetchInsights}
                disabled={isLoadingInsights}
                className="text-xs font-semibold px-3 py-1 bg-accent/20 text-accent rounded-full hover:bg-accent/30 transition-colors disabled:opacity-50"
              >
                {isLoadingInsights ? "Analyzing..." : "Refresh Insights"}
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <AIInsights 
              insights={insights} 
              isLoading={isLoadingInsights} 
              onFirstLoad={fetchInsights}
            />
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-white/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="bg-green-100 text-green-700 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Pro Tip</p>
              <p className="text-xs text-muted-foreground">Exams contribute 40% to your final grade. Focus heavily on your finals!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}