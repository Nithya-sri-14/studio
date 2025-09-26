'use server';

/**
 * @fileOverview An AI agent that classifies BMI and provides reasoning.
 *
 * - classifyBmiWithReasoning - A function that classifies BMI and provides reasoning.
 * - ClassifyBmiWithReasoningInput - The input type for the classifyBmiWithReasoning function.
 * - ClassifyBmiWithReasoningOutput - The return type for the classifyBmiWithReasoning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyBmiWithReasoningInputSchema = z.object({
  bmi: z.number().describe('The BMI value to classify.'),
});
export type ClassifyBmiWithReasoningInput = z.infer<typeof ClassifyBmiWithReasoningInputSchema>;

const ClassifyBmiWithReasoningOutputSchema = z.object({
  category: z
    .string()
    .describe(
      'The BMI category: Underweight, Normal Weight, Overweight, or Obese, and a short reason why.'
    ),
});
export type ClassifyBmiWithReasoningOutput = z.infer<typeof ClassifyBmiWithReasoningOutputSchema>;

export async function classifyBmiWithReasoning(
  input: ClassifyBmiWithReasoningInput
): Promise<ClassifyBmiWithReasoningOutput> {
  return classifyBmiWithReasoningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyBmiWithReasoningPrompt',
  input: {schema: ClassifyBmiWithReasoningInputSchema},
  output: {schema: ClassifyBmiWithReasoningOutputSchema},
  prompt: `Given the BMI value of {{bmi}}, classify it into one of the following categories and provide a short explanation of how close the value is to the boundaries of that category:\n\n- Underweight: BMI < 18.5\n- Normal Weight: 18.5 <= BMI < 24.9\n- Overweight: 25.0 <= BMI < 29.9\n- Obesity: BMI >= 30.0\n\nRespond with the category and the reasoning in one short sentence.`,
});

const classifyBmiWithReasoningFlow = ai.defineFlow(
  {
    name: 'classifyBmiWithReasoningFlow',
    inputSchema: ClassifyBmiWithReasoningInputSchema,
    outputSchema: ClassifyBmiWithReasoningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
