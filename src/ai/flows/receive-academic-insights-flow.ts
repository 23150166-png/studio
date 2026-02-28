'use server';
/**
 * @fileOverview A Genkit flow for providing academic insights and advice based on student scores.
 *
 * - receiveAcademicInsights - A function that processes student scores and provides personalized feedback and advice.
 * - ReceiveAcademicInsightsInput - The input type for the receiveAcademicInsights function.
 * - ReceiveAcademicInsightsOutput - The return type for the receiveAcademicInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Helper function to calculate average of an array of numbers
const calculateAverage = (scores: number[]): number => {
  if (scores.length === 0) return 0;
  return scores.reduce((sum, score) => sum + score, 0) / scores.length;
};

const ScoreArraySchema = z.array(z.number().min(0).max(100)).describe('An array of scores for a category, each between 0 and 100.');

const ReceiveAcademicInsightsInputSchema = z.object({
  quizzes: ScoreArraySchema,
  assignments: ScoreArraySchema,
  exams: ScoreArraySchema,
});
export type ReceiveAcademicInsightsInput = z.infer<typeof ReceiveAcademicInsightsInputSchema>;

const ReceiveAcademicInsightsOutputSchema = z.object({
  feedback: z.string().describe('Personalized feedback on academic standing.'),
  advice: z.string().describe('Actionable advice for academic improvement.'),
});
export type ReceiveAcademicInsightsOutput = z.infer<typeof ReceiveAcademicInsightsOutputSchema>;

// Internal schema for the prompt's input, combining raw scores and calculated metrics
const AcademicInsightPromptInputSchema = z.object({
  quizzes: ScoreArraySchema,
  assignments: ScoreArraySchema,
  exams: ScoreArraySchema,
  avgQuizzes: z.number().describe('Average score for quizzes.'),
  avgAssignments: z.number().describe('Average score for assignments.'),
  avgExams: z.number().describe('Average score for exams.'),
  finalGrade: z.number().describe('Calculated final weighted grade.'),
});

const academicInsightPrompt = ai.definePrompt({
  name: 'academicInsightPrompt',
  input: {schema: AcademicInsightPromptInputSchema},
  output: {schema: ReceiveAcademicInsightsOutputSchema},
  prompt: `You are an academic insight assistant. A student has provided their scores for quizzes, assignments, and exams.\nTheir individual scores are:\nQuizzes: {{#each quizzes}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\nAssignments: {{#each assignments}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\nExams: {{#each exams}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\n\nBased on these scores, their category averages and calculated final weighted grade are:\nAverage Quiz Score: {{avgQuizzes}}\nAverage Assignment Score: {{avgAssignments}}\nAverage Exam Score: {{avgExams}}\nCalculated Final Weighted Grade (Quizzes 30%, Assignments 30%, Exams 40%): {{finalGrade}}\n\nProvide brief, personalized feedback on their academic standing and actionable advice on potential focus areas for academic improvement to achieve desired grades.\nFocus on areas where they might improve the most. If a category average is significantly lower than others, highlight it.\nEnsure the feedback is encouraging and constructive.\n`
});

const receiveAcademicInsightsFlow = ai.defineFlow(
  {
    name: 'receiveAcademicInsightsFlow',
    inputSchema: ReceiveAcademicInsightsInputSchema,
    outputSchema: ReceiveAcademicInsightsOutputSchema,
  },
  async input => {
    const avgQuizzes = calculateAverage(input.quizzes);
    const avgAssignments = calculateAverage(input.assignments);
    const avgExams = calculateAverage(input.exams);

    // Using the weighted formula: Final = (Q × 30%) + (A × 30%) + (E × 40%)
    const finalGrade = (avgQuizzes * 0.3) + (avgAssignments * 0.3) + (avgExams * 0.4);

    const {output} = await academicInsightPrompt({
      quizzes: input.quizzes,
      assignments: input.assignments,
      exams: input.exams,
      avgQuizzes: parseFloat(avgQuizzes.toFixed(2)), // Format to 2 decimal places
      avgAssignments: parseFloat(avgAssignments.toFixed(2)),
      avgExams: parseFloat(avgExams.toFixed(2)),
      finalGrade: parseFloat(finalGrade.toFixed(2)),
    });

    if (!output) {
      throw new Error('Failed to generate academic insights.');
    }

    return output;
  }
);

export async function receiveAcademicInsights(
  input: ReceiveAcademicInsightsInput
): Promise<ReceiveAcademicInsightsOutput> {
  return receiveAcademicInsightsFlow(input);
}
