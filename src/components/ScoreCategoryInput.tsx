"use client";

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Book, FileText, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScoreCategoryInputProps {
  label: string;
  scores: number[];
  setScores: (scores: number[]) => void;
  weight: number;
  icon: 'book' | 'file-text' | 'graduation-cap';
}

export function ScoreCategoryInput({ label, scores, setScores, weight, icon }: ScoreCategoryInputProps) {
  const handleScoreChange = (index: number, value: string) => {
    const numValue = value === '' ? 0 : parseFloat(value);
    
    // Immediate validation logic (clamp 0-100)
    const validValue = isNaN(numValue) ? 0 : Math.max(0, Math.min(100, numValue));
    
    const newScores = [...scores];
    newScores[index] = validValue;
    setScores(newScores);
  };

  const addScore = () => {
    setScores([...scores, 0]);
  };

  const removeScore = (index: number) => {
    if (scores.length <= 1) {
      setScores([0]);
      return;
    }
    const newScores = scores.filter((_, i) => i !== index);
    setScores(newScores);
  };

  const IconComponent = {
    'book': Book,
    'file-text': FileText,
    'graduation-cap': GraduationCap
  }[icon];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-1.5 rounded-lg">
            <IconComponent className="w-4 h-4 text-primary" />
          </div>
          <Label className="text-base font-semibold">{label}</Label>
          <span className="text-xs font-medium px-2 py-0.5 bg-secondary text-muted-foreground rounded-full">
            {(weight * 100).toFixed(0)}% Weight
          </span>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={addScore}
          className="text-primary hover:text-primary hover:bg-primary/5 font-medium"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Score
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {scores.map((score, index) => (
          <div key={index} className="group relative">
            <Input
              type="number"
              min="0"
              max="100"
              value={score === 0 && scores.length > 1 ? '' : score}
              placeholder="0-100"
              onChange={(e) => handleScoreChange(index, e.target.value)}
              className={cn(
                "h-12 text-lg font-medium transition-all focus:ring-2 focus:ring-primary/20",
                score > 0 ? "border-primary/30" : "border-input"
              )}
            />
            {scores.length > 1 && (
              <button
                onClick={() => removeScore(index)}
                className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            )}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-muted-foreground pointer-events-none uppercase">
              Score
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}