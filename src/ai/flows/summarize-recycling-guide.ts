'use server';

/**
 * @fileOverview Summarizes a recycling guide to provide key points.
 *
 * - summarizeRecyclingGuide - A function that summarizes the recycling guide.
 * - SummarizeRecyclingGuideInput - The input type for the summarizeRecyclingGuide function.
 * - SummarizeRecyclingGuideOutput - The return type for the summarizeRecyclingGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRecyclingGuideInputSchema = z.object({
  guideText: z.string().describe('The full text of the recycling guide.'),
});
export type SummarizeRecyclingGuideInput = z.infer<typeof SummarizeRecyclingGuideInputSchema>;

const SummarizeRecyclingGuideOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the recycling guide.'),
});
export type SummarizeRecyclingGuideOutput = z.infer<typeof SummarizeRecyclingGuideOutputSchema>;

export async function summarizeRecyclingGuide(
  input: SummarizeRecyclingGuideInput
): Promise<SummarizeRecyclingGuideOutput> {
  return summarizeRecyclingGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeRecyclingGuidePrompt',
  input: {schema: SummarizeRecyclingGuideInputSchema},
  output: {schema: SummarizeRecyclingGuideOutputSchema},
  prompt: `Summarize the following recycling guide, focusing on the key points and important instructions:

{{{guideText}}}`,
});

const summarizeRecyclingGuideFlow = ai.defineFlow(
  {
    name: 'summarizeRecyclingGuideFlow',
    inputSchema: SummarizeRecyclingGuideInputSchema,
    outputSchema: SummarizeRecyclingGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
