'use server';

/**
 * @fileOverview A waste image analysis AI agent.
 *
 * - analyzeWasteImage - A function that handles the waste image analysis process.
 * - AnalyzeWasteImageInput - The input type for the analyzeWasteImage function.
 * - AnalyzeWasteImageOutput - The return type for the analyzeWasteImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeWasteImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of waste, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeWasteImageInput = z.infer<typeof AnalyzeWasteImageInputSchema>;

const AnalyzeWasteImageOutputSchema = z.object({
  wasteType: z.string().describe('The type of waste in the image.'),
  recyclingInstructions: z.string().describe('Instructions on how to properly recycle the waste.'),
});
export type AnalyzeWasteImageOutput = z.infer<typeof AnalyzeWasteImageOutputSchema>;

export async function analyzeWasteImage(input: AnalyzeWasteImageInput): Promise<AnalyzeWasteImageOutput> {
  return analyzeWasteImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeWasteImagePrompt',
  input: {schema: AnalyzeWasteImageInputSchema},
  output: {schema: AnalyzeWasteImageOutputSchema},
  prompt: `You are an expert in waste management and recycling.

You will analyze the image of waste provided and identify the type of waste.
Based on the waste type, you will provide detailed instructions on how to properly recycle it.

Use the following image as the primary source of information about the waste.

Photo: {{media url=photoDataUri}}

Respond with the waste type and recycling instructions.`,
});

const analyzeWasteImageFlow = ai.defineFlow(
  {
    name: 'analyzeWasteImageFlow',
    inputSchema: AnalyzeWasteImageInputSchema,
    outputSchema: AnalyzeWasteImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
