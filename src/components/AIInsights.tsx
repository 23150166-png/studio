"use client";

import React, { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles, ArrowRightCircle, MessageSquare } from 'lucide-react';
import { type ReceiveAcademicInsightsOutput } from '@/ai/flows/receive-academic-insights-flow';

interface AIInsightsProps {
  insights: ReceiveAcademicInsightsOutput | null;
  isLoading: boolean;
  onFirstLoad: () => void;
}

export function AIInsights({ insights, isLoading, onFirstLoad }: AIInsightsProps) {
  useEffect(() => {
    // Attempt initial load
    onFirstLoad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-4 py-2">
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
        <div className="pt-4 border-t space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  if (!insights) {
    return (
      <div className="py-8 text-center space-y-3">
        <div className="bg-muted rounded-full w-12 h-12 flex items-center justify-center mx-auto">
          <Sparkles className="w-6 h-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground font-medium">Click "Refresh Insights" to get personalized academic advice.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 relative overflow-hidden">
        <div className="absolute top-2 right-2 opacity-10">
          <MessageSquare className="w-12 h-12" />
        </div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
          Academic Standing
        </h4>
        <p className="text-sm leading-relaxed text-foreground font-medium italic">
          "{insights.feedback}"
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-accent mb-2 flex items-center gap-1.5">
          <ArrowRightCircle className="w-3.5 h-3.5" /> Action Plan
        </h4>
        <div className="bg-accent/5 rounded-xl p-4 border border-accent/10">
          <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
            {insights.advice}
          </p>
        </div>
      </div>
    </div>
  );
}